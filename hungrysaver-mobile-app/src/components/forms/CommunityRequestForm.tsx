import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { COLORS, ALLOWED_CITIES, INITIATIVES } from '../../constants/theme';
import { CustomButton } from '../ui/CustomButton';
import { CustomInput } from '../ui/CustomInput';
import { SelectPicker, PickerOption } from '../ui/SelectPicker';
import { submitCommunityRequest } from '../../services/firestoreService';
import { useAuth } from '../../contexts/AuthContext';
import { HelpCircle, Sparkles, AlertCircle } from 'lucide-react-native';

interface CommunityRequestFormProps {
  initialInitiative?: string;
  onSuccess?: () => void;
}

export const CommunityRequestForm: React.FC<CommunityRequestFormProps> = ({
  initialInitiative = 'annamitra-seva',
  onSuccess,
}) => {
  const { currentUser, userData } = useAuth();

  const [initiative, setInitiative] = useState(initialInitiative);
  const [location, setLocation] = useState(userData?.location ? userData.location.toUpperCase() : 'VIJAYAWADA');
  const [address, setAddress] = useState('');
  const [beneficiaryName, setBeneficiaryName] = useState(userData?.firstName || '');
  const [beneficiaryContact, setBeneficiaryContact] = useState(userData?.contactNumber || '');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high'>('medium');
  const [numberOfPeople, setNumberOfPeople] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const cityOptions: PickerOption[] = ALLOWED_CITIES.map(c => ({
    label: c,
    value: c.toLowerCase(),
  }));

  const initiativeOptions: PickerOption[] = INITIATIVES.map(i => ({
    label: `${i.emoji} ${i.name}`,
    value: i.id,
    subtitle: i.tagline,
  }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!address.trim()) errs.address = 'Full address/landmark is required.';
    if (!beneficiaryName.trim()) errs.beneficiaryName = 'Beneficiary/Contact person name is required.';
    if (!beneficiaryContact.trim()) errs.beneficiaryContact = 'Phone number is required.';
    if (!description.trim()) errs.description = 'Please detail the support needed.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      await submitCommunityRequest({
        userId: currentUser?.uid || '',
        initiative,
        location: location.toLowerCase().trim(),
        location_lowercase: location.toLowerCase().trim(),
        address: address.trim(),
        beneficiaryName: beneficiaryName.trim(),
        beneficiaryContact: beneficiaryContact.trim(),
        description: description.trim(),
        urgency,
        details: {
          numberOfPeople: numberOfPeople.trim() || undefined,
        }
      });

      Alert.alert(
        'Request Submitted! 🙏',
        'Your community support call has been posted. Local volunteers will visit to verify and coordinate donor support.',
        [{ text: 'View My Requests', onPress: () => onSuccess && onSuccess() }]
      );

      setDescription('');
      setNumberOfPeople('');
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to submit request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroBox}>
        <HelpCircle size={22} color={COLORS.primary} />
        <Text style={styles.heroTitle}>Request Community Support</Text>
        <Text style={styles.heroSubtitle}>Tell us what your community, NGO, or family needs</Text>
      </View>

      {/* Select Initiative */}
      <SelectPicker
        label="Initiative Required *"
        value={initiative}
        options={initiativeOptions}
        onSelect={setInitiative}
      />

      {/* Urgency Selector */}
      <Text style={styles.inputLabel}>Urgency Level</Text>
      <View style={styles.urgencyRow}>
        {(['low', 'medium', 'high'] as const).map((level) => {
          const isSelected = urgency === level;
          const getColor = () => {
            if (level === 'high') return COLORS.danger;
            if (level === 'medium') return COLORS.warning;
            return COLORS.success;
          };
          return (
            <TouchableOpacity
              key={level}
              style={[
                styles.urgencyBtn,
                isSelected && { borderColor: getColor(), backgroundColor: `${getColor()}20` }
              ]}
              onPress={() => setUrgency(level)}
            >
              <Text style={[styles.urgencyBtnText, isSelected && { color: getColor(), fontWeight: '800' }]}>
                {level.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Location */}
      <SelectPicker
        label="City *"
        value={location.toLowerCase()}
        options={cityOptions}
        onSelect={setLocation}
      />

      <CustomInput
        label="Beneficiary / Location Address *"
        placeholder="Enter shelter name, door number, street, landmark..."
        value={address}
        onChangeText={setAddress}
        error={errors.address}
        multiline
        numberOfLines={2}
      />

      <CustomInput
        label="Beneficiary / Representative Name *"
        placeholder="e.g. Ramesh (Caregiver / NGO coordinator)"
        value={beneficiaryName}
        onChangeText={setBeneficiaryName}
        error={errors.beneficiaryName}
      />

      <CustomInput
        label="Beneficiary Phone Number *"
        placeholder="Enter contact mobile number"
        keyboardType="phone-pad"
        value={beneficiaryContact}
        onChangeText={setBeneficiaryContact}
        error={errors.beneficiaryContact}
      />

      <CustomInput
        label="Approximate People / Animals Count Affected"
        placeholder="e.g. 35 children, 12 stray dogs, 5 families"
        value={numberOfPeople}
        onChangeText={setNumberOfPeople}
      />

      <CustomInput
        label="Describe Immediate Requirements *"
        placeholder="Specify items, quantities, dietary needs, or emergency background..."
        value={description}
        onChangeText={setDescription}
        error={errors.description}
        multiline
        numberOfLines={4}
      />

      <CustomButton
        title="Submit Support Request"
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
  inputLabel: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  urgencyRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  urgencyBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  urgencyBtnText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
});
