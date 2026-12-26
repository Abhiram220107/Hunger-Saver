import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert, 
  Linking 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { 
  User, 
  Mail, 
  MapPin, 
  Phone, 
  GraduationCap, 
  ShieldCheck, 
  HelpCircle, 
  LogOut, 
  ExternalLink 
} from 'lucide-react-native';

export default function VolunteerSettingsScreen() {
  const router = useRouter();
  const { userData, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Sign Out', 
        style: 'destructive', 
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        } 
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar title="Volunteer Profile" subtitle="Account credentials & city coverage" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <ShieldCheck size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>{userData?.firstName || 'Verified Volunteer'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>VERIFIED VOLUNTEER</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Mail size={16} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>{userData?.email || 'N/A'}</Text>
          </View>

          {userData?.contactNumber && (
            <View style={styles.infoRow}>
              <Phone size={16} color={COLORS.success} style={{ marginRight: 8 }} />
              <Text style={styles.infoText}>{userData.contactNumber}</Text>
            </View>
          )}

          {userData?.location && (
            <View style={styles.infoRow}>
              <MapPin size={16} color={COLORS.info} style={{ marginRight: 8 }} />
              <Text style={styles.infoText}>Operating City: {userData.location.toUpperCase()}</Text>
            </View>
          )}

          {userData?.education && (
            <View style={styles.infoRow}>
              <GraduationCap size={16} color={COLORS.purple} style={{ marginRight: 8 }} />
              <Text style={styles.infoText}>Education: {userData.education}</Text>
            </View>
          )}
        </View>

        {/* Volunteer Guidelines */}
        <Text style={styles.sectionHeader}>Safety & Standard Guidelines</Text>
        <View style={styles.guidelinesCard}>
          <Text style={styles.ruleText}>• Always check food freshness before distributing cooked items.</Text>
          <Text style={styles.ruleText}>• Contact donor/beneficiary prior to arriving at the location.</Text>
          <Text style={styles.ruleText}>• Take clear, timestamped delivery proof photos.</Text>
          <Text style={styles.ruleText}>• In case of emergency or dispute, contact helpline immediately.</Text>
        </View>

        {/* Helpline Button */}
        <TouchableOpacity 
          style={styles.helplineBtn}
          onPress={() => Linking.openURL('tel:8317579761')}
        >
          <HelpCircle size={18} color={COLORS.primary} />
          <Text style={styles.helplineText}>Call Volunteer Support Helpline (8317579761)</Text>
          <ExternalLink size={16} color={COLORS.textMuted} />
        </TouchableOpacity>

        {/* Sign out */}
        <CustomButton
          title="Sign Out"
          onPress={handleLogout}
          variant="danger"
          size="lg"
          style={{ marginTop: 20 }}
          icon={<LogOut size={18} color="#FFFFFF" />}
        />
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
  profileCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  userName: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  roleBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: COLORS.success,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 6,
  },
  roleText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '800',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  guidelinesCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  ruleText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8,
  },
  helplineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
  },
  helplineText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    marginLeft: 10,
  },
});
