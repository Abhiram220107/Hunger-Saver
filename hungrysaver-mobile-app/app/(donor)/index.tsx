import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, INITIATIVES } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { MetricCard } from '../../src/components/ui/MetricCard';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToUserDonations } from '../../src/services/firestoreService';
import { DonationData } from '../../src/types';
import { 
  Gift, 
  Heart, 
  Award, 
  ArrowRight, 
  Utensils, 
  GraduationCap, 
  Shield, 
  Recycle, 
  Zap, 
  Home, 
  Clock, 
  Sparkles 
} from 'lucide-react-native';

export default function DonorHomeScreen() {
  const router = useRouter();
  const { userData, currentUser } = useAuth();
  const [donations, setDonations] = useState<DonationData[]>([]);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsub = subscribeToUserDonations(currentUser.uid, (list) => {
      setDonations(list);
    });
    return () => unsub();
  }, [currentUser]);

  const completedCount = donations.filter(d => d.status === 'delivered' || d.status === 'completed').length;
  const activeCount = donations.filter(d => d.status !== 'delivered' && d.status !== 'completed').length;

  const getInitiativeIcon = (id: string) => {
    switch (id) {
      case 'annamitra-seva': return <Utensils size={20} color="#10B981" />;
      case 'vidya-jyothi': return <GraduationCap size={20} color="#3B82F6" />;
      case 'suraksha-setu': return <Shield size={20} color="#F59E0B" />;
      case 'punarasha': return <Recycle size={20} color="#8B5CF6" />;
      case 'raksha-jyothi': return <Zap size={20} color="#EF4444" />;
      default: return <Home size={20} color="#EC4899" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Donor Hub"
        subtitle={`Welcome, ${userData?.firstName || 'Friend'}`}
        onOpenChatbot={() => setShowChatbot(true)}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Hero Welcome Box */}
        <View style={styles.welcomeBanner}>
          <View style={styles.welcomeLeft}>
            <View style={styles.badgeRow}>
              <Sparkles size={14} color={COLORS.primary} />
              <Text style={styles.badgeText}>Active Community Hero</Text>
            </View>
            <Text style={styles.welcomeTitle}>Make an Impact Today</Text>
            <Text style={styles.welcomeSubtitle}>
              Every meal, book, and emergency supply brings hope to a family in your city.
            </Text>
          </View>
          <CustomButton
            title="Donate Now"
            onPress={() => router.push('/(donor)/donate')}
            size="sm"
            style={styles.donateBtn}
          />
        </View>

        {/* Impact Metric Cards */}
        <Text style={styles.sectionHeader}>Your Giving Snapshot</Text>
        <View style={styles.metricsRow}>
          <MetricCard
            title="Total Pledges"
            value={donations.length}
            icon={<Gift size={18} color={COLORS.primary} />}
            subtitle="Lifetime contributions"
          />
          <MetricCard
            title="Completed"
            value={completedCount}
            icon={<Heart size={18} color={COLORS.success} />}
            subtitle="Delivered & verified"
            color={COLORS.success}
          />
          <MetricCard
            title="Active Tasks"
            value={activeCount}
            icon={<Clock size={18} color={COLORS.warning} />}
            subtitle="In progress"
            color={COLORS.warning}
          />
        </View>

        {/* Active & Recent Contributions */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeader}>Recent Contributions</Text>
          <TouchableOpacity onPress={() => router.push('/(donor)/contributions')}>
            <Text style={styles.viewAllText}>View All ({donations.length})</Text>
          </TouchableOpacity>
        </View>

        {donations.length === 0 ? (
          <View style={styles.emptyCard}>
            <Gift size={32} color={COLORS.primary} style={{ marginBottom: 8 }} />
            <Text style={styles.emptyTitle}>No Donations Yet</Text>
            <Text style={styles.emptyDesc}>Start by creating your first donation under any of our 6 initiatives.</Text>
            <CustomButton
              title="Create Donation"
              onPress={() => router.push('/(donor)/donate')}
              variant="outline"
              size="sm"
              style={{ marginTop: 12 }}
            />
          </View>
        ) : (
          donations.slice(0, 3).map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.donationItemCard}
              onPress={() => router.push('/(donor)/contributions')}
              activeOpacity={0.8}
            >
              <View style={styles.cardTopRow}>
                <Text style={styles.itemInitiative}>{item.initiative.toUpperCase()}</Text>
                <StatusBadge status={item.status} />
              </View>
              <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
              <View style={styles.cardBottomRow}>
                <Text style={[styles.itemCity, { flex: 1, marginRight: 8 }]} numberOfLines={1}>📍 {item.location_lowercase.toUpperCase()}</Text>
                {item.volunteerName && (
                  <Text style={[styles.itemVolunteer, { flexShrink: 0 }]} numberOfLines={1}>Volunteer: {item.volunteerName}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}

        {/* 6 Initiatives Shortcuts */}
        <Text style={styles.sectionHeader}>Support Our Initiatives</Text>
        <View style={styles.initiativesGrid}>
          {INITIATIVES.map((init) => (
            <TouchableOpacity
              key={init.id}
              style={styles.initiativeGridItem}
              onPress={() => router.push('/(donor)/donate')}
              activeOpacity={0.8}
            >
              <View style={[styles.gridIconBox, { backgroundColor: init.bgColor }]}>
                {getInitiativeIcon(init.id)}
              </View>
              <Text style={styles.gridItemName} numberOfLines={1}>{init.name}</Text>
              <Text style={styles.gridItemTagline} numberOfLines={1}>{init.tagline}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Community Calls Banner */}
        <View style={styles.communityCallsBanner}>
          <Text style={styles.callsTitle}>Verified Community Calls</Text>
          <Text style={styles.callsDesc}>
            Families and shelters in your area have requested immediate support. Check open requests to pledge assistance.
          </Text>
          <CustomButton
            title="Browse Community Calls"
            onPress={() => router.push('/(donor)/community-calls')}
            variant="outline"
            size="sm"
            style={{ marginTop: 10, alignSelf: 'flex-start' }}
          />
        </View>
      </ScrollView>

      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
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
  welcomeBanner: {
    backgroundColor: COLORS.bgCard,
    borderColor: 'rgba(252, 128, 25, 0.3)',
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  welcomeLeft: {
    marginBottom: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  welcomeTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '900',
  },
  welcomeSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  donateBtn: {
    alignSelf: 'flex-start',
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  metricsRow: {
    flexDirection: 'row',
    marginHorizontal: -4,
    marginBottom: 16,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 12,
  },
  viewAllText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  donationItemCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemInitiative: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  itemDesc: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 8,
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
  },
  itemCity: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  itemVolunteer: {
    color: COLORS.info,
    fontSize: 12,
    fontWeight: '600',
  },
  initiativesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  initiativeGridItem: {
    width: '48.5%',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  gridIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  gridItemName: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  gridItemTagline: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  communityCallsBanner: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderColor: COLORS.info,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  callsTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  callsDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
});
