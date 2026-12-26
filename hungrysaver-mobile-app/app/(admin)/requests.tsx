import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  } from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { subscribeToAllCommunityRequests } from '../../src/services/firestoreService';
import { CommunityRequest } from '../../src/types';
import { HelpCircle, MapPin, User } from 'lucide-react-native';

export default function AdminCommunityRequestsScreen() {
  const [requests, setRequests] = useState<CommunityRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeToAllCommunityRequests((list) => {
      setRequests(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="All Community Requests"
        subtitle={`${requests.length} total records logged`}
      />

      {loading ? (
        <LoadingSpinner message="Fetching community requests..." />
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<HelpCircle size={32} color={COLORS.primary} />}
              title="No Community Requests"
              description="No community calls found in database."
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

              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={14} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>{item.address}</Text>
                </View>
                <View style={styles.infoRow}>
                  <User size={14} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Beneficiary: {item.beneficiaryName} ({item.beneficiaryContact})</Text>
                </View>
                {item.volunteerName && (
                  <View style={styles.infoRow}>
                    <Text style={styles.volunteerTag}>Volunteer: {item.volunteerName}</Text>
                  </View>
                )}
                {item.donorName && (
                  <View style={styles.infoRow}>
                    <Text style={styles.donorTag}>Claimed By: {item.donorName}</Text>
                  </View>
                )}
              </View>
            </View>
          )}
        />
      )}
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
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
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
  desc: {
    color: COLORS.textPrimary,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  infoBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    flex: 1,
  },
  volunteerTag: {
    color: COLORS.info,
    fontSize: 12,
    fontWeight: '600',
  },
  donorTag: {
    color: COLORS.success,
    fontSize: 12,
    fontWeight: '600',
  },
});
