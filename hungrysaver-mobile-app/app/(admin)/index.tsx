import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { MetricCard } from '../../src/components/ui/MetricCard';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { 
  subscribeToAllUsers, 
  subscribeToAllDonations, 
  subscribeToAllCommunityRequests,
  subscribeToPendingVolunteers
} from '../../src/services/firestoreService';
import { UserData, DonationData, CommunityRequest } from '../../src/types';
import { 
  ShieldCheck, 
  Users, 
  Gift, 
  HelpCircle, 
  UserCheck, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Sparkles 
} from 'lucide-react-native';

export default function AdminOverviewScreen() {
  const router = useRouter();
  const [users, setUsers] = useState<UserData[]>([]);
  const [donations, setDonations] = useState<DonationData[]>([]);
  const [requests, setRequests] = useState<CommunityRequest[]>([]);
  const [pendingVolunteers, setPendingVolunteers] = useState<UserData[]>([]);

  useEffect(() => {
    const unsubUsers = subscribeToAllUsers(setUsers);
    const unsubDonations = subscribeToAllDonations(setDonations);
    const unsubRequests = subscribeToAllCommunityRequests(setRequests);
    const unsubPending = subscribeToPendingVolunteers(setPendingVolunteers);

    return () => {
      unsubUsers();
      unsubDonations();
      unsubRequests();
      unsubPending();
    };
  }, []);

  const totalVolunteers = users.filter(u => u.userType === 'volunteer').length;
  const totalDonors = users.filter(u => u.userType === 'donor').length;
  const totalCommunity = users.filter(u => u.userType === 'community').length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Admin Control Center"
        subtitle="Platform metrics & oversight"
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Pending Approval Banner */}
        {pendingVolunteers.length > 0 && (
          <TouchableOpacity 
            style={styles.pendingAlert}
            onPress={() => router.push('/(admin)/approvals')}
            activeOpacity={0.85}
          >
            <View style={styles.alertIconBox}>
              <UserCheck size={20} color="#FFFFFF" />
            </View>
            <View style={styles.alertContent}>
              <Text style={styles.alertTitle}>
                {pendingVolunteers.length} Volunteer Application{pendingVolunteers.length > 1 ? 's' : ''} Pending
              </Text>
              <Text style={styles.alertSubtitle}>Tap to review credentials and approve</Text>
            </View>
            <ArrowRight size={18} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {/* Top Metric Cards */}
        <Text style={styles.sectionHeader}>Platform Overview</Text>
        <View style={styles.metricsContainer}>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Total Users"
              value={users.length}
              icon={<Users size={18} color={COLORS.primary} />}
              subtitle={`${totalDonors} Donors, ${totalVolunteers} Vol.`}
            />
            <MetricCard
              title="Pending Approvals"
              value={pendingVolunteers.length}
              icon={<UserCheck size={18} color={COLORS.warning} />}
              subtitle="Awaiting review"
              color={COLORS.warning}
            />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Total Donations"
              value={donations.length}
              icon={<Gift size={18} color={COLORS.success} />}
              subtitle="All 6 initiatives"
              color={COLORS.success}
            />
            <MetricCard
              title="Community Calls"
              value={requests.length}
              icon={<HelpCircle size={18} color={COLORS.info} />}
              subtitle="Needs posted"
              color={COLORS.info}
            />
          </View>
        </View>

        {/* Quick Navigation Cards */}
        <Text style={styles.sectionHeader}>Management Hub</Text>
        <View style={styles.hubGrid}>
          <TouchableOpacity 
            style={styles.hubCard}
            onPress={() => router.push('/(admin)/approvals')}
            activeOpacity={0.85}
          >
            <View style={[styles.hubIcon, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <UserCheck size={20} color={COLORS.warning} />
            </View>
            <Text style={styles.hubTitle}>Volunteer Approvals</Text>
            <Text style={styles.hubDesc}>{pendingVolunteers.length} in queue</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.hubCard}
            onPress={() => router.push('/(admin)/users')}
            activeOpacity={0.85}
          >
            <View style={[styles.hubIcon, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Users size={20} color={COLORS.info} />
            </View>
            <Text style={styles.hubTitle}>User Directory</Text>
            <Text style={styles.hubDesc}>{users.length} registered</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.hubCard}
            onPress={() => router.push('/(admin)/donations')}
            activeOpacity={0.85}
          >
            <View style={[styles.hubIcon, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Gift size={20} color={COLORS.success} />
            </View>
            <Text style={styles.hubTitle}>All Donations</Text>
            <Text style={styles.hubDesc}>{donations.length} records</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.hubCard}
            onPress={() => router.push('/(admin)/requests')}
            activeOpacity={0.85}
          >
            <View style={[styles.hubIcon, { backgroundColor: COLORS.primaryMuted }]}>
              <HelpCircle size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.hubTitle}>Community Requests</Text>
            <Text style={styles.hubDesc}>{requests.length} records</Text>
          </TouchableOpacity>
        </View>

        {/* Live Activity Feed */}
        <Text style={styles.sectionHeader}>Recent Platform Activity</Text>
        {donations.slice(0, 4).map((d) => (
          <View key={d.id} style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <Text style={styles.activityInitiative} numberOfLines={1}>🎁 {d.initiative.toUpperCase()}</Text>
              <StatusBadge status={d.status} />
            </View>
            <Text style={styles.activityDesc} numberOfLines={2}>{d.description}</Text>
            <View style={styles.activityFooter}>
              <Text style={[styles.activityMeta, { flex: 1, marginRight: 8 }]} numberOfLines={1}>📍 {d.location_lowercase.toUpperCase()}</Text>
              <Text style={[styles.activityMeta, { flexShrink: 0 }]} numberOfLines={1}>Donor: {d.donorName}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  pendingAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  alertIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '800',
  },
  alertSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  metricsContainer: {
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    marginHorizontal: -3,
    marginBottom: 6,
  },
  hubGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  hubCard: {
    width: '48.5%',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  hubIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  hubTitle: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  hubDesc: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  activityCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  activityInitiative: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
    marginRight: 8,
  },
  activityDesc: {
    color: COLORS.textPrimary,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  activityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 6,
  },
  activityMeta: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
});
