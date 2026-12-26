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
import { UserData } from '../../types';
import { CustomButton } from '../ui/CustomButton';
import { CustomInput } from '../ui/CustomInput';
import { updateVolunteerStatus } from '../../services/firestoreService';
import { X, UserCheck, UserX, MapPin, Phone, GraduationCap, Mail } from 'lucide-react-native';

interface VolunteerApprovalModalProps {
  visible: boolean;
  volunteer: UserData | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const VolunteerApprovalModal: React.FC<VolunteerApprovalModalProps> = ({
  visible,
  volunteer,
  onClose,
  onSuccess,
}) => {
  const [rejectionReason, setRejectionReason] = useState('');
  const [loading, setLoading] = useState(false);

  if (!volunteer) return null;

  const handleApprove = async () => {
    setLoading(true);
    try {
      await updateVolunteerStatus(volunteer.uid, 'approved');
      Alert.alert('Volunteer Approved! ✅', `${volunteer.firstName} can now login and receive city tasks.`);
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    if (!rejectionReason.trim()) {
      Alert.alert('Reason Required', 'Please provide a reason for rejecting this volunteer application.');
      return;
    }
    setLoading(true);
    try {
      await updateVolunteerStatus(volunteer.uid, 'rejected', rejectionReason.trim());
      Alert.alert('Volunteer Application Rejected', 'The applicant has been updated.');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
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
            <View>
              <Text style={styles.title}>Volunteer Verification</Text>
              <Text style={styles.subtitle}>Review Applicant Credentials</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 24 }}>
            {/* Volunteer Details */}
            <View style={styles.card}>
              <Text style={styles.name}>{volunteer.firstName}</Text>

              <View style={styles.infoRow}>
                <Mail size={16} color={COLORS.primary} style={{ marginRight: 8 }} />
                <Text style={styles.infoText}>{volunteer.email}</Text>
              </View>

              {volunteer.contactNumber && (
                <View style={styles.infoRow}>
                  <Phone size={16} color={COLORS.success} style={{ marginRight: 8 }} />
                  <Text style={styles.infoText}>{volunteer.contactNumber}</Text>
                </View>
              )}

              {volunteer.location && (
                <View style={styles.infoRow}>
                  <MapPin size={16} color={COLORS.info} style={{ marginRight: 8 }} />
                  <Text style={styles.infoText}>City: {volunteer.location.toUpperCase()}</Text>
                </View>
              )}

              {volunteer.education && (
                <View style={styles.infoRow}>
                  <GraduationCap size={16} color={COLORS.purple} style={{ marginRight: 8 }} />
                  <Text style={styles.infoText}>Education: {volunteer.education}</Text>
                </View>
              )}
            </View>

            {/* Actions */}
            <Text style={styles.actionHeader}>Decision Action</Text>

            <CustomButton
              title="Approve Volunteer ✅"
              onPress={handleApprove}
              loading={loading}
              variant="success"
              style={{ marginBottom: 16 }}
            />

            <View style={styles.rejectBox}>
              <CustomInput
                label="Rejection Reason"
                placeholder="e.g. Incomplete phone number, unserviceable city..."
                value={rejectionReason}
                onChangeText={setRejectionReason}
              />
              <CustomButton
                title="Reject Volunteer Application ❌"
                onPress={handleReject}
                loading={loading}
                variant="danger"
              />
            </View>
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
  title: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  closeBtn: {
    padding: 6,
  },
  body: {
    padding: 18,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  actionHeader: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  rejectBox: {
    backgroundColor: COLORS.bgCard,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
  },
});
