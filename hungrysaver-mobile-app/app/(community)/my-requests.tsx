import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  } from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToUserRequests } from '../../src/services/firestoreService';
import { CommunityRequest } from '../../src/types';
import { HelpCircle, MapPin, User, Phone, CheckCircle, Clock } from 'lucide-react-native';

export default function CommunityMyRequestsScreen() {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState<CommunityRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsub = subscribeToUserRequests(currentUser.uid, (list) => {
      setRequests(list);
      setLoading(false);
    });
    return () => unsub();
  }, [currentUser]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="My Requests"
        subtitle="Track verification & fulfillment status"
        onOpenChatbot={() => setShowChatbot(true)}
      />

      {loading ? (
        <LoadingSpinner message="Fetching your requests..." />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<HelpCircle size={32} color={COLORS.primary} />}
              title="No Requests Posted"
              description="You haven't submitted any community assistance requests yet."
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.headerTitleContainer}>
                  <Text style={styles.initiative} numberOfLines={1}>{item.initiative.toUpperCase()}</Text>
                  <Text style={styles.city} numberOfLines={1} ellipsizeMode="tail">📍 {item.location?.toUpperCase()}</Text>
                </View>
                <StatusBadge status={item.status} />
              </View>

              <Text style={styles.description}>{item.description}</Text>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={15} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>{item.address}</Text>
                </View>

                {item.volunteerName && (
                  <View style={styles.infoRow}>
                    <User size={15} color={COLORS.info} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>
                      Assigned Volunteer: <Text style={{ fontWeight: '700', color: COLORS.textPrimary }}>{item.volunteerName}</Text>
                    </Text>
                  </View>
                )}

                {item.donorName && (
                  <View style={styles.infoRow}>
                    <CheckCircle size={15} color={COLORS.success} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>
                      Claimed by Donor: <Text style={{ fontWeight: '700', color: COLORS.success }}>{item.donorName}</Text>
                    </Text>
                  </View>
                )}

                {item.decisionNotes && (
                  <View style={styles.notesBox}>
                    <Text style={styles.notesTitle}>Volunteer Notes:</Text>
                    <Text style={styles.notesText}>{item.decisionNotes}</Text>
                  </View>
                )}

                {item.denialReason && (
                  <View style={[styles.notesBox, { borderColor: COLORS.danger }]}>
                    <Text style={[styles.notesTitle, { color: COLORS.danger }]}>Rejection Reason:</Text>
                    <Text style={styles.notesText}>{item.denialReason}</Text>
                  </View>
                )}
              </View>
            </View>
          )}
        />
      )}

      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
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
    marginBottom: 10,
  },
  headerTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  initiative: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  city: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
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
    fontSize: 13,
    flex: 1,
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
