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
import { COLORS, INITIATIVES } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { MetricCard } from '../../src/components/ui/MetricCard';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToUserRequests } from '../../src/services/firestoreService';
import { CommunityRequest } from '../../src/types';
import { 
  HelpCircle, 
  HeartHandshake, 
  ArrowRight, 
  Utensils, 
  GraduationCap, 
  Shield, 
  Recycle, 
  Zap, 
  Home, 
  CheckCircle, 
  PhoneCall 
} from 'lucide-react-native';

export default function CommunityHomeScreen() {
  const router = useRouter();
  const { userData, currentUser } = useAuth();
  const [requests, setRequests] = useState<CommunityRequest[]>([]);
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsub = subscribeToUserRequests(currentUser.uid, (list) => {
      setRequests(list);
    });
    return () => unsub();
  }, [currentUser]);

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
        title="Community Support"
        subtitle={`Hello, ${userData?.firstName || 'Friend'}`}
        onOpenChatbot={() => setShowChatbot(true)}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <View style={styles.helpBadge}>
            <HeartHandshake size={16} color="#FFFFFF" />
            <Text style={styles.helpBadgeText}>COMMUNITY AID NETWORK</Text>
          </View>
          <Text style={styles.welcomeTitle}>Need Support for Your Community?</Text>
          <Text style={styles.welcomeSubtitle}>
            Whether it is meals for a family, student school kits, emergency clothes, or shelter aid — post your request for verified volunteer assistance.
          </Text>
          <CustomButton
            title="Post a New Request"
            onPress={() => router.push('/(community)/request')}
            size="sm"
            style={{ marginTop: 14, alignSelf: 'flex-start' }}
          />
        </View>

        {/* Requests Snapshot */}
        <Text style={styles.sectionHeader}>Your Request Status</Text>
        <View style={styles.metricsRow}>
          <MetricCard
            title="Total Requests"
            value={requests.length}
            icon={<HelpCircle size={18} color={COLORS.primary} />}
            subtitle="Lifetime calls"
          />
          <MetricCard
            title="In Verification"
            value={requests.filter(r => r.status === 'pending' || r.status === 'VOLUNTEER_ACCEPTED' || r.status === 'REACHED_COMMUNITY').length}
            icon={<Shield size={18} color={COLORS.warning} />}
            subtitle="Volunteer on duty"
            color={COLORS.warning}
          />
          <MetricCard
            title="Claimed / Fulfilled"
            value={requests.filter(r => r.status === 'DONOR_CLAIMED' || r.status === 'APPROVED_BY_VOLUNTEER' || r.status === 'completed').length}
            icon={<CheckCircle size={18} color={COLORS.success} />}
            subtitle="Donor backed"
            color={COLORS.success}
          />
        </View>

        {/* Active Requests List */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeader}>Active Requests</Text>
          <TouchableOpacity onPress={() => router.push('/(community)/my-requests')}>
            <Text style={styles.viewAllText}>View All ({requests.length})</Text>
          </TouchableOpacity>
        </View>

        {requests.length === 0 ? (
          <View style={styles.emptyCard}>
            <HelpCircle size={32} color={COLORS.primary} style={{ marginBottom: 8 }} />
            <Text style={styles.emptyTitle}>No Active Requests</Text>
            <Text style={styles.emptyDesc}>If your family, shelter, or community needs assistance, tap below to submit a call.</Text>
            <CustomButton
              title="Request Assistance"
              onPress={() => router.push('/(community)/request')}
              variant="outline"
              size="sm"
              style={{ marginTop: 12 }}
            />
          </View>
        ) : (
          requests.slice(0, 3).map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.requestCard}
              onPress={() => router.push('/(community)/my-requests')}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.initiativeTitle}>{item.initiative.toUpperCase()}</Text>
                <StatusBadge status={item.status} />
              </View>
              <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
              <View style={styles.cardFooter}>
                <Text style={[styles.cardLocation, { flex: 1, marginRight: 8 }]} numberOfLines={1}>📍 {item.location.toUpperCase()}</Text>
                {item.volunteerName && (
                  <Text style={[styles.cardVolunteer, { flexShrink: 0 }]} numberOfLines={1}>Volunteer: {item.volunteerName}</Text>
                )}
              </View>
            </TouchableOpacity>
          ))
        )}

        {/* 6 Initiatives Direct Selector */}
        <Text style={styles.sectionHeader}>Select Category to Request</Text>
        <View style={styles.initiativesGrid}>
          {INITIATIVES.map((init) => (
            <TouchableOpacity
              key={init.id}
              style={styles.initiativeItem}
              onPress={() => router.push('/(community)/request')}
              activeOpacity={0.8}
            >
              <View style={[styles.iconBox, { backgroundColor: init.bgColor }]}>
                {getInitiativeIcon(init.id)}
              </View>
              <Text style={styles.itemName} numberOfLines={1}>{init.name}</Text>
              <Text style={styles.itemTagline} numberOfLines={1}>{init.tagline}</Text>
            </TouchableOpacity>
          ))}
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
  helpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  helpBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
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
  requestCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  initiativeTitle: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  cardDesc: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
  },
  cardLocation: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  cardVolunteer: {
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
  initiativeItem: {
    width: '48.5%',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  itemName: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  itemTagline: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
});
