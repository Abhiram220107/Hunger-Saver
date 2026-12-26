import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Alert 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, ALLOWED_CITIES, INITIATIVES } from '../../constants/theme';
import { CustomButton } from '../ui/CustomButton';
import { CustomInput } from '../ui/CustomInput';
import { SelectPicker, PickerOption } from '../ui/SelectPicker';
import { submitDonation } from '../../services/firestoreService';
import { uploadImageToImgBB } from '../../services/imageUploadService';
import { useAuth } from '../../contexts/AuthContext';
import { Camera, ImagePlus, Check, Sparkles } from 'lucide-react-native';

interface DonorDonationFormProps {
  initialInitiative?: string;
  onSuccess?: () => void;
}

export const DonorDonationForm: React.FC<DonorDonationFormProps> = ({
  initialInitiative = 'annamitra-seva',
  onSuccess,
}) => {
  const { currentUser, userData } = useAuth();

  // Core Form State
  const [initiative, setInitiative] = useState(initialInitiative);
  const [location, setLocation] = useState(userData?.location ? userData.location.toUpperCase() : 'VIJAYAWADA');
  const [hostel, setHostel] = useState('');
  const [address, setAddress] = useState('');
  const [donorName, setDonorName] = useState(userData?.firstName || '');
  const [donorContact, setDonorContact] = useState(userData?.contactNumber || '');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initiative Specific Details State
  const [foodType, setFoodType] = useState<'veg' | 'non-veg'>('veg');
  const [foodQuantity, setFoodQuantity] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [eduAmount, setEduAmount] = useState('');
  const [eduPurpose, setEduPurpose] = useState<'fees' | 'books' | 'uniform'>('books');
  const [childName, setChildName] = useState('');
  const [surakshaType, setSurakshaType] = useState<'clothing' | 'books' | 'groceries'>('groceries');
  const [surakshaCondition, setSurakshaCondition] = useState<'new' | 'used'>('new');
  const [punarashaCategory, setPunarashaCategory] = useState<'electronics' | 'furniture' | 'clothing'>('clothing');
  const [punarashaWorking, setPunarashaWorking] = useState(true);
  const [emergencyType, setEmergencyType] = useState<'medical' | 'accident' | 'animal'>('medical');
  const [urgencyLevel, setUrgencyLevel] = useState<'1' | '2' | '3' | '4' | '5'>('3');
  const [shelterPreference, setShelterPreference] = useState<'human' | 'animal' | 'both'>('both');

  const cityOptions: PickerOption[] = ALLOWED_CITIES.map(c => ({
    label: c,
    value: c.toLowerCase(),
  }));

  const initiativeOptions: PickerOption[] = INITIATIVES.map(i => ({
    label: `${i.emoji} ${i.name}`,
    value: i.id,
    subtitle: i.tagline,
  }));

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera roll permissions are required to select donation photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!address.trim()) errs.address = 'Pickup address is required.';
    if (!donorName.trim()) errs.donorName = 'Donor name is required.';
    if (!donorContact.trim()) errs.donorContact = 'Contact phone number is required.';
    if (!description.trim()) errs.description = 'Please describe what you are donating.';
    if (location.toLowerCase().includes('kalasalingam') && !hostel.trim()) {
      errs.hostel = 'Hostel name/number is required for Kalasalingam location.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      let uploadedImageUrl = '';
      if (imageUri) {
        uploadedImageUrl = await uploadImageToImgBB(imageUri);
      }

      await submitDonation({
        userId: currentUser?.uid || '',
        initiative,
        location_lowercase: location.toLowerCase().trim(),
        address: address.trim(),
        donorName: donorName.trim(),
        donorContact: donorContact.trim(),
        hostel: hostel.trim() || undefined,
        imageUrl: uploadedImageUrl || undefined,
        description: description.trim(),
        details: {
          foodType,
          quantity: foodQuantity.trim() || undefined,
          preparationTime: prepTime.trim() || undefined,
          amount: eduAmount.trim() || undefined,
          purpose: eduPurpose,
          childName: childName.trim() || undefined,
          itemType: surakshaType,
          condition: surakshaCondition,
          itemCategory: punarashaCategory,
          workingCondition: punarashaWorking,
          emergencyType,
          urgencyLevel,
          shelterPreference,
        }
      });

      Alert.alert(
        'Donation Submitted! 🎉',
        'Thank you for your generous contribution! Nearby volunteers in your city have been notified for pickup.',
        [{ text: 'View Contributions', onPress: () => onSuccess && onSuccess() }]
      );

      // Reset
      setDescription('');
      setImageUri(null);
      setFoodQuantity('');
      setPrepTime('');
    } catch (err: any) {
      Alert.alert('Submission Error', err.message || 'Failed to submit donation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroBox}>
        <Sparkles size={20} color={COLORS.primary} />
        <Text style={styles.heroTitle}>Make a Meaningful Impact</Text>
        <Text style={styles.heroSubtitle}>Choose an initiative and submit your contribution details</Text>
      </View>

      {/* Select Initiative */}
      <SelectPicker
        label="Select Initiative *"
        value={initiative}
        options={initiativeOptions}
        onSelect={setInitiative}
      />

      {/* Dynamic Initiative Fields */}
      {initiative === 'annamitra-seva' && (
        <View style={styles.dynamicSection}>
          <Text style={styles.sectionHeader}>🍛 Annamitra Seva Details</Text>
          <View style={styles.toggleRow}>
            <TouchableOpacity 
              style={[styles.toggleBtn, foodType === 'veg' && styles.toggleBtnActive]}
              onPress={() => setFoodType('veg')}
            >
              <Text style={[styles.toggleBtnText, foodType === 'veg' && styles.toggleBtnTextActive]}>🟢 Pure Veg</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, foodType === 'non-veg' && styles.toggleBtnActive]}
              onPress={() => setFoodType('non-veg')}
            >
              <Text style={[styles.toggleBtnText, foodType === 'non-veg' && styles.toggleBtnTextActive]}>🔴 Non-Veg</Text>
            </TouchableOpacity>
          </View>

          <CustomInput
            label="Approximate Quantity (Meals/KGs)"
            placeholder="e.g. 25 meals / 10 kg rice packets"
            value={foodQuantity}
            onChangeText={setFoodQuantity}
          />
          <CustomInput
            label="Cooked / Prepared Time"
            placeholder="e.g. Cooked today at 12:30 PM"
            value={prepTime}
            onChangeText={setPrepTime}
          />
        </View>
      )}

      {initiative === 'vidya-jyothi' && (
        <View style={styles.dynamicSection}>
          <Text style={styles.sectionHeader}>📚 Vidya Jyothi Details</Text>
          <CustomInput
            label="Child / Student Name (Optional)"
            placeholder="e.g. Sponsoring student name if known"
            value={childName}
            onChangeText={setChildName}
          />
          <CustomInput
            label="Pledge Amount / Books Count"
            placeholder="e.g. ₹2,500 or 15 School Notebooks"
            value={eduAmount}
            onChangeText={setEduAmount}
          />
        </View>
      )}

      {initiative === 'punarasha' && (
        <View style={styles.dynamicSection}>
          <Text style={styles.sectionHeader}>🔄 PunarAsha Details</Text>
          <CustomInput
            label="Item Categories"
            placeholder="e.g. 5 Shirts, 2 Pants, 1 Table Fan"
            value={description}
            onChangeText={setDescription}
          />
        </View>
      )}

      {/* Location & Address */}
      <SelectPicker
        label="Pickup City *"
        value={location.toLowerCase()}
        options={cityOptions}
        onSelect={setLocation}
      />

      {location.toLowerCase().includes('kalasalingam') && (
        <CustomInput
          label="Hostel Name & Room Number *"
          placeholder="e.g. Bharathi Hostel, Room 304"
          value={hostel}
          onChangeText={setHostel}
          error={errors.hostel}
        />
      )}

      <CustomInput
        label="Complete Pickup Address *"
        placeholder="Enter door number, street, landmark, city..."
        value={address}
        onChangeText={setAddress}
        error={errors.address}
        multiline
        numberOfLines={2}
      />

      {/* Donor Contact */}
      <CustomInput
        label="Your Full Name *"
        placeholder="Enter your name"
        value={donorName}
        onChangeText={setDonorName}
        error={errors.donorName}
      />

      <CustomInput
        label="Your Contact Phone Number *"
        placeholder="Enter 10-digit mobile number"
        keyboardType="phone-pad"
        value={donorContact}
        onChangeText={setDonorContact}
        error={errors.donorContact}
      />

      <CustomInput
        label="Description / Special Instructions *"
        placeholder="Detail what is included, packaging condition, or pickup time preference..."
        value={description}
        onChangeText={setDescription}
        error={errors.description}
        multiline
        numberOfLines={3}
      />

      {/* Image Upload */}
      <Text style={styles.inputLabel}>Donation Photo (Optional)</Text>
      <TouchableOpacity style={styles.imageUploadBox} onPress={pickImage} activeOpacity={0.8}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
        ) : (
          <View style={styles.imagePlaceholder}>
            <ImagePlus size={32} color={COLORS.primary} />
            <Text style={styles.imageUploadText}>Tap to add photo of items / food</Text>
            <Text style={styles.imageUploadSubtext}>Helps volunteers prepare suitable transport</Text>
          </View>
        )}
      </TouchableOpacity>

      <CustomButton
        title="Submit Donation For Pickup"
        onPress={handleSubmit}
        loading={loading}
        size="lg"
        style={{ marginTop: 14 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heroBox: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 6,
  },
  heroSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 4,
  },
  dynamicSection: {
    backgroundColor: COLORS.bgCard,
    borderColor: 'rgba(252, 128, 25, 0.25)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  sectionHeader: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  toggleBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryMuted,
  },
  toggleBtnText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  toggleBtnTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  inputLabel: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  imageUploadBox: {
    height: 140,
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    alignItems: 'center',
  },
  imageUploadText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  imageUploadSubtext: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
});
