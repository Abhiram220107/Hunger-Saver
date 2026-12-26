import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  Modal 
} from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToUserDonations } from '../../src/services/firestoreService';
import { DonationData } from '../../src/types';
import { 
  Gift, 
  MapPin, 
  User, 
  Phone, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Image as ImageIcon, 
  X, 
  Sparkles 
} from 'lucide-react-native';

export default function DonorContributionsScreen() {
  const { currentUser } = useAuth();
  const [donations, setDonations] = useState<DonationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');

  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsub = subscribeToUserDonations(currentUser.uid, (list) => {
      setDonations(list);
      setLoading(false);
    });
    return () => unsub();
  }, [currentUser]);

  const filteredDonations = donations.filter((item) => {
    if (statusFilter === 'pending') return item.status === 'pending';
    if (statusFilter === 'in-progress') return item.status === 'accepted' || item.status === 'picked';
    if (statusFilter === 'completed') return item.status === 'delivered' || item.status === 'completed';
    return true;
  });

  const renderStatusTracker = (status: string) => {
    const steps = [
      { key: 'pending', label: 'Submitted' },
      { key: 'accepted', label: 'Accepted' },
      { key: 'picked', label: 'Picked Up' },
      { key: 'delivered', label: 'Delivered' },
    ];

    const getStepIndex = () => {
      switch (status?.toLowerCase()) {
        case 'pending': return 0;
        case 'accepted': return 1;
        case 'picked': return 2;
        case 'delivered':
        case 'completed': return 3;
        default: return 0;
      }
    };

    const currentIndex = getStepIndex();

    return (
      <View style={styles.trackerContainer}>
        <View style={styles.trackerLineBackground} />
        <View 
          style={[
            styles.trackerLineActive, 
            { width: `${(currentIndex / (steps.length - 1)) * 100}%` }
          ]} 
        />
        <View style={styles.trackerStepsRow}>
          {steps.map((step, idx) => {
            const isCompleted = idx <= currentIndex;
            return (
              <View key={step.key} style={styles.trackerStepItem}>
                <View style={[styles.stepDot, isCompleted && styles.stepDotActive]}>
                  {isCompleted && <CheckCircle size={10} color="#FFFFFF" />}
                </View>
                <Text style={[styles.stepLabel, isCompleted && styles.stepLabelActive]}>
                  {step.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="My Contributions"
        subtitle="Live tracking & delivery proof"
        onOpenChatbot={() => setShowChatbot(true)}
      />

      {/* Filter Tabs */}
      <View style={styles.filterRow}>
        {(['all', 'pending', 'in-progress', 'completed'] as const).map((filter) => {
          const isActive = statusFilter === filter;
          return (
            <TouchableOpacity
              key={filter}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setStatusFilter(filter)}
            >
              <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                {filter.replace('-', ' ').toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <LoadingSpinner message="Fetching your contributions..." />
      ) : (
        <FlatList
          data={filteredDonations}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<Gift size={32} color={COLORS.primary} />}
              title="No Contributions Found"
              description={
                statusFilter === 'all'
                  ? "You haven't posted any donations yet."
                  : `No donations under '${statusFilter}' filter.`
              }
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* Header */}
              <View style={styles.cardHeader}>
                <View style={styles.headerTitleContainer}>
                  <Text style={styles.initiativeTitle} numberOfLines={1}>{item.initiative.toUpperCase()}</Text>
                  <Text style={styles.cityText} numberOfLines={1} ellipsizeMode="tail">📍 {item.location_lowercase?.toUpperCase()}</Text>
                </View>
                <StatusBadge status={item.status} />
              </View>

              {/* Progress Timeline */}
              {renderStatusTracker(item.status)}

              {/* Description */}
              <Text style={styles.descriptionText}>{item.description}</Text>

              {/* Details Box */}
              <View style={styles.detailsBox}>
                <View style={styles.infoRow}>
                  <MapPin size={15} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>{item.address}</Text>
                </View>

                {item.volunteerName && (
                  <View style={styles.infoRow}>
                    <User size={15} color={COLORS.info} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>
                      Assigned Volunteer: <Text style={{ color: COLORS.textPrimary, fontWeight: '700' }}>{item.volunteerName}</Text>
                    </Text>
                  </View>
                )}

                {item.volunteerContact && (
                  <View style={styles.infoRow}>
                    <Phone size={15} color={COLORS.success} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Volunteer Phone: {item.volunteerContact}</Text>
                  </View>
                )}

                {item.feedback && (
                  <View style={styles.feedbackBox}>
                    <Text style={styles.feedbackLabel}>Delivery Confirmation Note:</Text>
                    <Text style={styles.feedbackText}>{item.feedback}</Text>
                  </View>
                )}
              </View>

              {/* Images Row */}
              <View style={styles.imagesRow}>
                {item.imageUrl && (
                  <TouchableOpacity 
                    style={styles.imageThumbnail}
                    onPress={() => setSelectedImage(item.imageUrl!)}
                  >
                    <Image source={{ uri: item.imageUrl }} style={styles.thumb} />
                    <Text style={styles.imageTag}>Donation Item</Text>
                  </TouchableOpacity>
                )}

                {item.feedbackImageUrl && (
                  <TouchableOpacity 
                    style={styles.imageThumbnail}
                    onPress={() => setSelectedImage(item.feedbackImageUrl!)}
                  >
                    <Image source={{ uri: item.feedbackImageUrl }} style={styles.thumb} />
                    <Text style={[styles.imageTag, { color: COLORS.success }]}>Delivery Proof ✅</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
        />
      )}

      {/* Image Preview Modal */}
      <Modal visible={!!selectedImage} transparent animationType="fade">
        <View style={styles.imageModalOverlay}>
          <TouchableOpacity 
            style={styles.imageModalClose}
            onPress={() => setSelectedImage(null)}
          >
            <X size={26} color="#FFFFFF" />
          </TouchableOpacity>
          {selectedImage && (
            <Image 
              source={{ uri: selectedImage }} 
              style={styles.fullImage} 
              resizeMode="contain" 
            />
          )}
        </View>
      </Modal>

      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.bgDark,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
  },
  filterChipTextActive: {
    color: COLORS.primary,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  initiativeTitle: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  cityText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  trackerContainer: {
    position: 'relative',
    marginVertical: 12,
    paddingHorizontal: 6,
  },
  trackerLineBackground: {
    position: 'absolute',
    top: 6,
    left: 10,
    right: 10,
    height: 3,
    backgroundColor: COLORS.border,
  },
  trackerLineActive: {
    position: 'absolute',
    top: 6,
    left: 10,
    height: 3,
    backgroundColor: COLORS.primary,
  },
  trackerStepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trackerStepItem: {
    alignItems: 'center',
  },
  stepDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stepDotActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stepLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '600',
  },
  stepLabelActive: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  descriptionText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  detailsBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    flex: 1,
  },
  feedbackBox: {
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  feedbackLabel: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
  },
  feedbackText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    marginTop: 2,
  },
  imagesRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  imageThumbnail: {
    marginRight: 10,
  },
  thumb: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  imageTag: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 3,
    fontWeight: '600',
  },
  imageModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageModalClose: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  fullImage: {
    width: '90%',
    height: '75%',
  },
});
