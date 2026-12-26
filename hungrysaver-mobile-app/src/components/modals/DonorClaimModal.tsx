import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Alert 
} from 'react-native';
import { COLORS } from '../../constants/theme';
import { CommunityRequest } from '../../types';
import { CustomButton } from '../ui/CustomButton';
import { CustomInput } from '../ui/CustomInput';
import { claimCommunityRequest } from '../../services/firestoreService';
import { useAuth } from '../../contexts/AuthContext';
import { X, Heart, MapPin, User, Phone, CheckCircle } from 'lucide-react-native';

interface DonorClaimModalProps {
  visible: boolean;
  request: CommunityRequest | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const DonorClaimModal: React.FC<DonorClaimModalProps> = ({
  visible,
  request,
  onClose,
  onSuccess,
}) => {
  const { userData, currentUser } = useAuth();
  const [donorAddress, setDonorAddress] = useState('');
  const [donorNotes, setDonorNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!request) return null;

  const handleClaim = async () => {
    if (!donorAddress.trim()) {
      setError('Please provide your pickup address or delivery address.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await claimCommunityRequest(
        request.id!,
        currentUser?.uid || '',
        userData?.firstName || 'Anonymous Donor',
        userData?.contactNumber || 'Contact not provided',
        donorAddress.trim(),
        donorNotes.trim()
      );

      Alert.alert(
        'Pledge Successful! 🎉',
        'Thank you for stepping up to fulfill this community call! Our volunteers will coordinate the pickup/delivery.',
        [{ text: 'Great!', onPress: () => { onSuccess(); onClose(); } }]
      );
    } catch (err: any) {
      setError(err.message || 'Failed to claim request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <View style={styles.heartBox}>
                <Heart size={20} color="#FFFFFF" fill="#FFFFFF" />
              </View>
              <View>
                <Text style={styles.title}>Fulfill Community Call</Text>
                <Text style={styles.subtitle}>{request.initiative.toUpperCase()}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 24 }}>
            {/* Request Summary Card */}
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Beneficiary Need:</Text>
              <Text style={styles.summaryDesc}>{request.description}</Text>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <MapPin size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
                <Text style={styles.infoText}>{request.address} ({request.location})</Text>
              </View>

              <View style={styles.infoRow}>
                <User size={16} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                <Text style={styles.infoText}>Beneficiary: {request.beneficiaryName}</Text>
              </View>

              <View style={styles.verifiedChip}>
                <CheckCircle size={14} color={COLORS.success} style={{ marginRight: 4 }} />
                <Text style={styles.verifiedText}>Verified On-Ground by Volunteer</Text>
              </View>
            </View>

            {/* Form */}
            <Text style={styles.sectionHeader}>Your Contribution Details</Text>

            <CustomInput
              label="Your Pickup / Contribution Address *"
              placeholder="Enter your house/flat, landmark, city..."
              value={donorAddress}
              onChangeText={(t) => { setDonorAddress(t); setError(''); }}
              error={error}
              multiline
              numberOfLines={3}
            />

            <CustomInput
              label="Additional Notes / Item Details"
              placeholder="e.g. 10 kg rice packets, 4 sets of uniforms ready for pickup..."
              value={donorNotes}
              onChangeText={setDonorNotes}
              multiline
              numberOfLines={3}
            />

            <CustomButton
              title="Confirm & Claim Request"
              onPress={handleClaim}
              loading={loading}
              style={{ marginTop: 12 }}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.bgDark,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    backgroundColor: COLORS.bgCard,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heartBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 6,
  },
  body: {
    padding: 18,
  },
  summaryCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  summaryTitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  summaryDesc: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  verifiedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successMuted,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  verifiedText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
});
