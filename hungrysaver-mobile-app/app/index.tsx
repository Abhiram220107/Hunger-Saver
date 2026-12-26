import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Linking,
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { COLORS, INITIATIVES } from '../src/constants/theme';
import { useAuth } from '../src/contexts/AuthContext';
import { CustomButton } from '../src/components/ui/CustomButton';
import { MetricCard } from '../src/components/ui/MetricCard';
import { ChatbotModal } from '../src/components/modals/ChatbotModal';
import { 
  HeartHandshake, 
  Utensils, 
  GraduationCap, 
  Shield, 
  Recycle, 
  Zap, 
  Home, 
  Users, 
  MapPin, 
  CheckCircle, 
  ArrowRight, 
  Bot, 
  PhoneCall, 
  Star, 
  Sparkles 
} from 'lucide-react-native';

export default function LandingHomeScreen() {
  const router = useRouter();
  const { currentUser, userData, loading } = useAuth();
  const [showChatbot, setShowChatbot] = useState(false);

  // Auto-redirect authenticated users to their corresponding dashboard
  useEffect(() => {
    if (!loading && currentUser && userData) {
      if (userData.userType === 'admin') {
        router.replace('/(admin)');
      } else if (userData.userType === 'volunteer') {
        if (userData.status === 'pending') {
          router.replace('/(auth)/pending-approval');
        } else {
          router.replace('/(volunteer)');
        }
      } else if (userData.userType === 'community') {
        router.replace('/(community)');
      } else {
        router.replace('/(donor)');
      }
    }
  }, [currentUser, userData, loading]);

  const callHelpline = () => {
    Linking.openURL('tel:8317579761');
  };

  const getInitiativeIcon = (id: string) => {
    switch (id) {
      case 'annamitra-seva': return <Utensils size={24} color="#10B981" />;
      case 'vidya-jyothi': return <GraduationCap size={24} color="#3B82F6" />;
      case 'suraksha-setu': return <Shield size={24} color="#F59E0B" />;
      case 'punarasha': return <Recycle size={24} color="#8B5CF6" />;
      case 'raksha-jyothi': return <Zap size={24} color="#EF4444" />;
      default: return <Home size={24} color="#EC4899" />;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Navbar */}
      <View style={styles.topNav}>
        <View style={styles.brandRow}>
          <Image 
            source={require('../assets/logo.png')} 
            style={styles.brandLogoImage} 
            resizeMode="contain" 
          />
          <Text style={styles.brandName}>HUNGRY SAVER</Text>
        </View>

        <View style={styles.navActions}>
          <TouchableOpacity 
            style={styles.chatbotBtn} 
            onPress={() => setShowChatbot(true)}
            activeOpacity={0.8}
          >
            <Bot size={18} color={COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.loginBtn}
            onPress={() => router.push('/(auth)/login')}
            activeOpacity={0.8}
          >
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.liveTag}>
            <Sparkles size={14} color={COLORS.primary} />
            <Text style={styles.liveTagText}>Community Support Platform</Text>
          </View>

          <Text style={styles.heroTitle}>
            Save Food, Save Lives — <Text style={styles.goldText}>Empower Your City</Text>
          </Text>

          <Text style={styles.heroDesc}>
            Connecting surplus food, student sponsorships, emergency medical kits, and shelter support with needy families across Andhra Pradesh & Tamil Nadu.
          </Text>

          <View style={styles.ctaRow}>
            <CustomButton
              title="Donate Now"
              onPress={() => router.push('/(auth)/login')}
              size="md"
              style={styles.primaryCta}
            />
            <CustomButton
              title="Volunteer"
              onPress={() => router.push('/(auth)/register')}
              variant="outline"
              size="md"
              style={styles.secondaryCta}
            />
          </View>
        </View>

        {/* Live Impact Counters */}
        <Text style={styles.sectionHeader}>Our Real-Time Impact</Text>
        <View style={styles.metricsContainer}>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Meals Saved"
              value="12,450+"
              icon={<Utensils size={18} color={COLORS.primary} />}
              subtitle="Distributed safely"
            />
            <MetricCard
              title="Active Volunteers"
              value="850+"
              icon={<Users size={18} color={COLORS.success} />}
              subtitle="Verified on ground"
              color={COLORS.success}
            />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard
              title="Cities Connected"
              value="15+"
              icon={<MapPin size={18} color={COLORS.info} />}
              subtitle="AP & Tamil Nadu"
              color={COLORS.info}
            />
            <MetricCard
              title="Delivery Success"
              value="98.5%"
              icon={<CheckCircle size={18} color={COLORS.purple} />}
              subtitle="Photo proof verified"
              color={COLORS.purple}
            />
          </View>
        </View>

        {/* 6 Community Initiatives */}
        <View style={styles.initiativesHeaderRow}>
          <Text style={styles.sectionHeader}>6 Core Community Initiatives</Text>
          <Text style={styles.sectionSub}>Targeted assistance programs for every urgent community need</Text>
        </View>

        {INITIATIVES.map((init) => (
          <TouchableOpacity 
            key={init.id} 
            style={styles.initiativeCard}
            onPress={() => router.push('/(auth)/login')}
            activeOpacity={0.85}
          >
            <View style={styles.initiativeCardTop}>
              <View style={[styles.initiativeIconBox, { backgroundColor: init.bgColor }]}>
                {getInitiativeIcon(init.id)}
              </View>
              <View style={styles.initiativeMeta}>
                <Text style={styles.initiativeName}>{init.name}</Text>
                <Text style={styles.initiativeTagline}>{init.tagline}</Text>
              </View>
            </View>

            <Text style={styles.initiativeDesc}>{init.description}</Text>

            <View style={styles.initiativeFooter}>
              <Text style={styles.learnMoreText}>Support This Cause</Text>
              <ArrowRight size={16} color={COLORS.primary} />
            </View>
          </TouchableOpacity>
        ))}

        {/* How It Works */}
        <Text style={styles.sectionHeader}>How Hungry Saver Works</Text>
        <View style={styles.howItWorksCard}>
          <View style={styles.stepRow}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>1</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Post Donation or Need</Text>
              <Text style={styles.stepDesc}>Donors list surplus meals or supplies; community members post verified needs.</Text>
            </View>
          </View>

          <View style={styles.stepDivider} />

          <View style={styles.stepRow}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>2</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Volunteer Accepts Task</Text>
              <Text style={styles.stepDesc}>Nearby background-verified volunteer accepts the city task and navigates to pickup.</Text>
            </View>
          </View>

          <View style={styles.stepDivider} />

          <View style={styles.stepRow}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumberText}>3</Text></View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Delivery & Proof Logged</Text>
              <Text style={styles.stepDesc}>Safe delivery is confirmed with timestamped photo proof and live status updates.</Text>
            </View>
          </View>
        </View>

        {/* Community Testimonials */}
        <Text style={styles.sectionHeader}>Voices of Change</Text>
        <View style={styles.testimonialCard}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={16} color={COLORS.primary} fill={COLORS.primary} />
            ))}
          </View>
          <Text style={styles.testimonialText}>
            "Hungry Saver helped our student group distribute over 200 excess wedding meal packets in Vijayawada within 45 minutes of cooking. Complete transparency!"
          </Text>
          <Text style={styles.testimonialAuthor}>— Priya K., Volunteer Coordinator</Text>
        </View>

        {/* Helpline & Hotline CTA */}
        <View style={styles.helplineBox}>
          <PhoneCall size={28} color={COLORS.primary} />
          <View style={styles.helplineContent}>
            <Text style={styles.helplineTitle}>Need Urgent Assistance?</Text>
            <Text style={styles.helplineDesc}>Call our community hotline anytime: 8317579761</Text>
          </View>
          <TouchableOpacity style={styles.callNowBtn} onPress={callHelpline}>
            <Text style={styles.callNowBtnText}>Call</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom CTA */}
        <View style={styles.footerCTA}>
          <Text style={styles.footerCTATitle}>Ready to Make a Difference?</Text>
          <CustomButton
            title="Get Started Now"
            onPress={() => router.push('/(auth)/register')}
            size="lg"
            style={{ marginTop: 14 }}
          />
        </View>
      </ScrollView>

      {/* Floating AI Chatbot Modal */}
      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: COLORS.bgDark,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandLogoImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  brandBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  brandName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  navActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatbotBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  loginBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },
  heroSection: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  liveTagText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 32,
    marginBottom: 10,
  },
  goldText: {
    color: COLORS.primary,
  },
  heroDesc: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 20,
  },
  ctaRow: {
    flexDirection: 'row',
  },
  primaryCta: {
    flex: 1,
    marginRight: 8,
  },
  secondaryCta: {
    flex: 1,
    marginLeft: 8,
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  sectionSub: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginBottom: 14,
  },
  initiativesHeaderRow: {
    marginTop: 12,
  },
  metricsContainer: {
    marginBottom: 20,
  },
  metricsRow: {
    flexDirection: 'row',
    marginHorizontal: -3,
    marginBottom: 6,
  },
  initiativeCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  initiativeCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  initiativeIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  initiativeMeta: {
    flex: 1,
  },
  initiativeName: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  initiativeTagline: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  initiativeDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  initiativeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
  },
  learnMoreText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  howItWorksCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  stepDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
  },
  stepDivider: {
    height: 20,
    width: 2,
    backgroundColor: COLORS.border,
    marginLeft: 13,
    marginVertical: 4,
  },
  testimonialCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: 'rgba(252, 128, 25, 0.3)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  testimonialText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 10,
  },
  testimonialAuthor: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  helplineBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  helplineContent: {
    flex: 1,
    marginLeft: 12,
  },
  helplineTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  helplineDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  callNowBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  callNowBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  footerCTA: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  footerCTATitle: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
  },
});
