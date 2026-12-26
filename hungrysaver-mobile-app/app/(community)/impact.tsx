import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  } from 'react-native';
import { COLORS, INITIATIVES } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { 
  HeartHandshake, 
  Sparkles, 
  Utensils, 
  GraduationCap, 
  Shield, 
  Recycle, 
  Zap, 
  Home, 
  CheckCircle 
} from 'lucide-react-native';

export default function CommunityStoriesScreen() {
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
      <HeaderBar title="Community Stories" subtitle="Transformative impact across our cities" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <Sparkles size={24} color={COLORS.primary} />
          <Text style={styles.bannerTitle}>Together We Rebuild Lives</Text>
          <Text style={styles.bannerSubtitle}>
            See how Hungry Saver donors and volunteers join hands to deliver real support across all 6 initiatives.
          </Text>
        </View>

        {/* Stories List */}
        <Text style={styles.sectionHeader}>Impact Spotlights</Text>

        {INITIATIVES.map((init) => (
          <View key={init.id} style={styles.storyCard}>
            <View style={styles.storyTop}>
              <View style={[styles.iconBox, { backgroundColor: init.bgColor }]}>
                {getInitiativeIcon(init.id)}
              </View>
              <View style={styles.meta}>
                <Text style={styles.title}>{init.name}</Text>
                <Text style={styles.tagline}>{init.tagline}</Text>
              </View>
            </View>

            <Text style={styles.desc}>{init.description}</Text>

            <View style={styles.verificationRow}>
              <CheckCircle size={14} color={COLORS.success} style={{ marginRight: 4 }} />
              <Text style={styles.verifiedText}>Active in Vijayawada, Guntur, Vizag, Tirupati & KARE</Text>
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
  banner: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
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
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
  },
  storyCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  storyTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  meta: {
    flex: 1,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  tagline: {
    color: COLORS.primaryLight,
    fontSize: 12,
    marginTop: 2,
  },
  desc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  verificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
  },
  verifiedText: {
    color: COLORS.textMuted,
    fontSize: 11,
  },
});
