import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  } from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { MetricCard } from '../../src/components/ui/MetricCard';
import { 
  Award, 
  Sparkles, 
  Utensils, 
  Heart, 
  Users, 
  GraduationCap, 
  CheckCircle, 
  Star 
} from 'lucide-react-native';

const BADGES = [
  { id: '1', title: 'First Giver', desc: 'Posted your first donation', unlocked: true, icon: '🌟' },
  { id: '2', title: 'Hunger Hero', desc: 'Provided 50+ meals to families', unlocked: true, icon: '🍛' },
  { id: '3', title: 'Education Sponsor', desc: 'Supported 3 student kits', unlocked: true, icon: '📚' },
  { id: '4', title: 'Community Pillar', desc: 'Fulfilled 5 verified calls', unlocked: false, icon: '🏛️' },
  { id: '5', title: 'City Champion', desc: 'Active in 2+ AP/TN cities', unlocked: false, icon: '🏆' },
];

export default function DonorImpactScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar title="Impact Hub" subtitle="Your milestones & community difference" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Total Impact Banner */}
        <View style={styles.banner}>
          <Sparkles size={24} color={COLORS.primary} />
          <Text style={styles.bannerTitle}>Your Giving Footprint</Text>
          <Text style={styles.bannerSubtitle}>
            Every contribution translates directly into meals served, students sponsored, and emergency supplies delivered.
          </Text>
        </View>

        {/* Counters */}
        <View style={styles.metricsGrid}>
          <MetricCard
            title="Meals Contributed"
            value="85+"
            icon={<Utensils size={18} color={COLORS.primary} />}
            subtitle="To local shelters"
          />
          <MetricCard
            title="Students Aided"
            value="4"
            icon={<GraduationCap size={18} color={COLORS.info} />}
            subtitle="Vidya Jyothi initiative"
            color={COLORS.info}
          />
          <MetricCard
            title="Communities Helped"
            value="3"
            icon={<Users size={18} color={COLORS.success} />}
            subtitle="Verified locations"
            color={COLORS.success}
          />
          <MetricCard
            title="Impact Rating"
            value="5.0 ★"
            icon={<Star size={18} color={COLORS.purple} />}
            subtitle="Volunteer verified"
            color={COLORS.purple}
          />
        </View>

        {/* Gamification Badges */}
        <Text style={styles.sectionHeader}>Achievements & Badges</Text>
        <View style={styles.badgesContainer}>
          {BADGES.map((badge) => (
            <View 
              key={badge.id} 
              style={[styles.badgeCard, !badge.unlocked && styles.badgeCardLocked]}
            >
              <Text style={styles.badgeEmoji}>{badge.icon}</Text>
              <View style={styles.badgeContent}>
                <View style={styles.badgeTitleRow}>
                  <Text style={[styles.badgeTitle, !badge.unlocked && styles.textLocked]}>
                    {badge.title}
                  </Text>
                  {badge.unlocked ? (
                    <View style={styles.unlockedTag}>
                      <CheckCircle size={12} color={COLORS.success} style={{ marginRight: 3 }} />
                      <Text style={styles.unlockedText}>UNLOCKED</Text>
                    </View>
                  ) : (
                    <Text style={styles.lockedTag}>LOCKED</Text>
                  )}
                </View>
                <Text style={styles.badgeDesc}>{badge.desc}</Text>
              </View>
            </View>
          ))}
        </View>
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
  banner: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  bannerTitle: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 6,
  },
  bannerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
    marginBottom: 20,
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  badgesContainer: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
  },
  badgeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  badgeCardLocked: {
    opacity: 0.5,
  },
  badgeEmoji: {
    fontSize: 28,
    marginRight: 14,
  },
  badgeContent: {
    flex: 1,
  },
  badgeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  badgeTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  textLocked: {
    color: COLORS.textMuted,
  },
  unlockedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  unlockedText: {
    color: COLORS.success,
    fontSize: 9,
    fontWeight: '800',
  },
  lockedTag: {
    color: COLORS.textMuted,
    fontSize: 9,
    fontWeight: '700',
  },
  badgeDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
