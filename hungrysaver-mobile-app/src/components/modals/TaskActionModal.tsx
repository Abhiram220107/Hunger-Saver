import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  Alert, 
  Linking 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../../constants/theme';
import { TaskItem } from '../../types';
import { CustomButton } from '../ui/CustomButton';
import { CustomInput } from '../ui/CustomInput';
import { StatusBadge } from '../ui/StatusBadge';
import { updateDonationStatus, updateCommunityRequestStatus } from '../../services/firestoreService';
import { uploadImageToImgBB } from '../../services/imageUploadService';
import { useAuth } from '../../contexts/AuthContext';
import { 
  X, 
  MapPin, 
  User, 
  Phone, 
  Navigation, 
  Camera, 
  CheckCircle, 
  AlertTriangle, 
  Clock 
} from 'lucide-react-native';

interface TaskActionModalProps {
  visible: boolean;
  task: TaskItem | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const TaskActionModal: React.FC<TaskActionModalProps> = ({
  visible,
  task,
  onClose,
  onSuccess,
}) => {
  const { userData, currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [feedbackNotes, setFeedbackNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [proofImageUri, setProofImageUri] = useState<string | null>(null);

  if (!task) return null;

  const isAssignedToMe = task.assignedTo === currentUser?.uid;
  const isDonation = task.taskType === 'donation';

  const openMapsNavigation = () => {
    const addressQuery = encodeURIComponent(`${task.address}, ${task.location}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${addressQuery}`);
  };

  const pickProofImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera roll permissions are required to upload delivery proof.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setProofImageUri(result.assets[0].uri);
    }
  };

  // Volunteer Action: Accept Task
  const handleAcceptTask = async () => {
    setLoading(true);
    try {
      if (isDonation) {
        await updateDonationStatus(task.id, 'accepted', {
          volunteerId: currentUser?.uid,
          volunteerName: userData?.firstName || 'Volunteer',
          volunteerContact: userData?.contactNumber || '',
          acceptedAt: new Date(),
        });
      } else {
        await updateCommunityRequestStatus(task.id, 'VOLUNTEER_ACCEPTED', {
          volunteerId: currentUser?.uid,
          volunteerName: userData?.firstName || 'Volunteer',
          volunteerContact: userData?.contactNumber || '',
          acceptedAt: new Date(),
        });
      }
      Alert.alert('Task Accepted!', 'You are now assigned to this task. Navigate to the location to proceed.');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Donation Action: Mark Picked Up
  const handleMarkPicked = async () => {
    setLoading(true);
    try {
      await updateDonationStatus(task.id, 'picked', {
        pickedAt: new Date(),
      });
      Alert.alert('Status Updated', 'Marked as Picked Up! Next step is delivering to beneficiary/shelter.');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Donation Action: Mark Delivered & Upload Proof
  const handleMarkDelivered = async () => {
    setLoading(true);
    try {
      let uploadedImageUrl = '';
      if (proofImageUri) {
        uploadedImageUrl = await uploadImageToImgBB(proofImageUri);
      }

      await updateDonationStatus(task.id, 'delivered', {
        deliveredAt: new Date(),
        feedback: feedbackNotes.trim(),
        feedbackImageUrl: uploadedImageUrl || undefined,
      });

      Alert.alert('Mission Accomplished! 🌟', 'Delivery confirmed and proof logged successfully. Great job!');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Community Request Action: Mark Reached Community
  const handleMarkReached = async () => {
    setLoading(true);
    try {
      await updateCommunityRequestStatus(task.id, 'REACHED_COMMUNITY', {
        reachedAt: new Date(),
      });
      Alert.alert('Reached Beneficiary', 'Verify the needs on the ground and then Approve for Donors or Reject.');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Community Request Action: Approve by Volunteer
  const handleApproveRequest = async () => {
    setLoading(true);
    try {
      await updateCommunityRequestStatus(task.id, 'APPROVED_BY_VOLUNTEER', {
        decisionAt: new Date(),
        decisionNotes: feedbackNotes.trim() || 'Verified on ground by volunteer.',
      });
      Alert.alert('Request Verified! ✅', 'This community request is now open for donors to fulfill.');
      onSuccess();
      onClose();
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Community Request Action: Reject by Volunteer
  const handleRejectRequest = async () => {
    if (!rejectionReason.trim()) {
      Alert.alert('Reason Required', 'Please provide a reason for rejecting this request.');
      return;
    }
    setLoading(true);
    try {
      await updateCommunityRequestStatus(task.id, 'REJECTED_BY_VOLUNTEER', {
        decisionAt: new Date(),
        denialReason: rejectionReason.trim(),
      });
      Alert.alert('Request Closed', 'This request has been marked as rejected.');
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
              <Text style={styles.title}>{task.initiative.toUpperCase()}</Text>
              <Text style={styles.subtitle}>{isDonation ? 'Donation Task' : 'Community Call Verification'}</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={22} color={COLORS.textPrimary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 30 }}>
            {/* Status & Overview */}
            <View style={styles.statusRow}>
              <StatusBadge status={task.status} />
              <TouchableOpacity onPress={openMapsNavigation} style={styles.mapsBtn}>
                <Navigation size={14} color="#FFFFFF" />
                <Text style={styles.mapsBtnText}>Open Maps</Text>
              </TouchableOpacity>
            </View>

            {/* Details Box */}
            <View style={styles.detailsBox}>
              <Text style={styles.descText}>{task.description}</Text>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <MapPin size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
                <Text style={styles.infoText}>{task.address} ({task.location})</Text>
              </View>

              {task.donorName && (
                <View style={styles.infoRow}>
                  <User size={16} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Donor: {task.donorName}</Text>
                </View>
              )}

              {task.donorContact && (
                <View style={styles.infoRow}>
                  <Phone size={16} color={COLORS.success} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Phone: {task.donorContact}</Text>
                </View>
              )}

              {task.beneficiaryName && (
                <View style={styles.infoRow}>
                  <User size={16} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Beneficiary: {task.beneficiaryName}</Text>
                </View>
              )}

              {task.beneficiaryContact && (
                <View style={styles.infoRow}>
                  <Phone size={16} color={COLORS.success} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Beneficiary Phone: {task.beneficiaryContact}</Text>
                </View>
              )}

              {task.imageUrl && (
                <Image source={{ uri: task.imageUrl }} style={styles.taskImage} resizeMode="cover" />
              )}
            </View>

            {/* ACTION PIPELINES */}
            {/* 1. Unassigned / Pending Task */}
            {task.status.toUpperCase() === 'PENDING' && (
              <CustomButton
                title="Accept This Task"
                onPress={handleAcceptTask}
                loading={loading}
                style={{ marginTop: 16 }}
              />
            )}

            {/* 2. Donation Pipeline (Assigned to Me) */}
            {isDonation && isAssignedToMe && task.status.toLowerCase() === 'accepted' && (
              <CustomButton
                title="Mark as Picked Up"
                onPress={handleMarkPicked}
                loading={loading}
                style={{ marginTop: 16 }}
              />
            )}

            {isDonation && isAssignedToMe && task.status.toLowerCase() === 'picked' && (
              <View style={styles.deliverySection}>
                <Text style={styles.sectionTitle}>Confirm Delivery & Proof</Text>

                <TouchableOpacity onPress={pickProofImage} style={styles.imagePickerBox}>
                  {proofImageUri ? (
                    <Image source={{ uri: proofImageUri }} style={styles.previewImage} />
                  ) : (
                    <View style={styles.imagePickerPlaceholder}>
                      <Camera size={28} color={COLORS.primary} />
                      <Text style={styles.imagePickerText}>Upload Delivery Proof Photo</Text>
                    </View>
                  )}
                </TouchableOpacity>

                <CustomInput
                  label="Delivery Feedback / Notes"
                  placeholder="e.g. Delivered 10 meals to Mother Teresa Home..."
                  value={feedbackNotes}
                  onChangeText={setFeedbackNotes}
                  multiline
                  numberOfLines={2}
                />

                <CustomButton
                  title="Mark Delivered & Complete"
                  onPress={handleMarkDelivered}
                  loading={loading}
                  style={{ marginTop: 8 }}
                />
              </View>
            )}

            {/* 3. Community Request Verification Pipeline */}
            {!isDonation && isAssignedToMe && task.status === 'VOLUNTEER_ACCEPTED' && (
              <CustomButton
                title="Mark Reached Beneficiary"
                onPress={handleMarkReached}
                loading={loading}
                style={{ marginTop: 16 }}
              />
            )}

            {!isDonation && isAssignedToMe && task.status === 'REACHED_COMMUNITY' && (
              <View style={styles.decisionSection}>
                <Text style={styles.sectionTitle}>Verification Decision</Text>
                
                <CustomInput
                  label="Verification Notes"
                  placeholder="Add notes on genuine need, urgency, or situation..."
                  value={feedbackNotes}
                  onChangeText={setFeedbackNotes}
                  multiline
                  numberOfLines={2}
                />

                <CustomButton
                  title="Approve for Donors ✅"
                  onPress={handleApproveRequest}
                  loading={loading}
                  variant="primary"
                  style={{ marginBottom: 10 }}
                />

                <CustomInput
                  label="Rejection Reason (If invalid)"
                  placeholder="Provide reason for rejecting..."
                  value={rejectionReason}
                  onChangeText={setRejectionReason}
                />

                <CustomButton
                  title="Reject Request ❌"
                  onPress={handleRejectRequest}
                  loading={loading}
                  variant="danger"
                />
              </View>
            )}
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
    maxHeight: '92%',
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  mapsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  mapsBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  detailsBox: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  descText: {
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
    flex: 1,
  },
  taskImage: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginTop: 12,
  },
  deliverySection: {
    marginTop: 14,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  decisionSection: {
    marginTop: 14,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  imagePickerBox: {
    height: 120,
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  imagePickerPlaceholder: {
    alignItems: 'center',
  },
  imagePickerText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 6,
    fontWeight: '600',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
});
