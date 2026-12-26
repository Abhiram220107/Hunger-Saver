import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  } from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { DonorClaimModal } from '../../src/components/modals/DonorClaimModal';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToApprovedCommunityRequests } from '../../src/services/firestoreService';
import { CommunityRequest } from '../../src/types';
import { 
  MessageSquareHeart, 
  MapPin, 
  User, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  HeartHandshake 
} from 'lucide-react-native';

export default function DonorCommunityCallsScreen() {
  const [requests, setRequests] = useState<CommunityRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<CommunityRequest | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    const unsub = subscribeToApprovedCommunityRequests((list) => {
      setRequests(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Community Calls"
        subtitle="Verified requests seeking donor pledges"
        onOpenChatbot={() => setShowChatbot(true)}
      />

      <View style={styles.banner}>
        <CheckCircle size={18} color={COLORS.success} style={{ marginRight: 8 }} />
        <Text style={styles.bannerText}>
          All requests here have been inspected and approved on the ground by volunteers.
        </Text>
      </View>

      {loading ? (
        <LoadingSpinner message="Scanning verified community calls..." />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<HeartHandshake size={34} color={COLORS.primary} />}
              title="No Open Calls Right Now"
              description="All community requests in your area are currently claimed or fulfilled. Thank you for your support!"
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardTop}>
                <View>
                  <Text style={styles.initiative}>{item.initiative.toUpperCase()}</Text>
                  <Text style={styles.locationText}>📍 {item.location?.toUpperCase()}</Text>
                </View>
                <View style={[
                  styles.urgencyBadge,
                  item.urgency === 'high' ? styles.urgencyHigh : styles.urgencyMed
                ]}>
                  <Text style={styles.urgencyText}>{item.urgency?.toUpperCase()} URGENCY</Text>
                </View>
              </View>

              <Text style={styles.description}>{item.description}</Text>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <User size={14} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Beneficiary: {item.beneficiaryName}</Text>
                </View>

                <View style={styles.infoRow}>
                  <MapPin size={14} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Location: {item.address}</Text>
                </View>

                {item.decisionNotes && (
                  <View style={styles.notesBox}>
                    <Text style={styles.notesTitle}>Volunteer Verification Notes:</Text>
                    <Text style={styles.notesText}>{item.decisionNotes}</Text>
                  </View>
                )}
              </View>

              <CustomButton
                title="Pledge Support & Claim"
                onPress={() => setSelectedRequest(item)}
                size="md"
                style={{ marginTop: 14 }}
              />
            </View>
          )}
        />
      )}

      {/* Claim Modal */}
      <DonorClaimModal
        visible={!!selectedRequest}
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onSuccess={() => setSelectedRequest(null)}
      />

      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: COLORS.success,
    borderWidth: 1,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
  },
  bannerText: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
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
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  initiative: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  locationText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  urgencyHigh: {
    backgroundColor: COLORS.dangerMuted,
    borderColor: COLORS.danger,
  },
  urgencyMed: {
    backgroundColor: COLORS.warningMuted,
    borderColor: COLORS.warning,
  },
  urgencyText: {
    color: COLORS.textPrimary,
    fontSize: 10,
    fontWeight: '800',
  },
  description: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  infoBox: {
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
  },
  notesBox: {
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  notesTitle: {
    color: COLORS.primaryLight,
    fontSize: 11,
    fontWeight: '700',
  },
  notesText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    marginTop: 2,
  },
});
