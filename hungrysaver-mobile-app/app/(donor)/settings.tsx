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
  ShieldCheck, 
  HelpCircle, 
  LogOut, 
  FileText, 
  ExternalLink 
} from 'lucide-react-native';

export default function DonorSettingsScreen() {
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
      <HeaderBar title="Profile & Settings" subtitle="Manage account & preferences" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>{userData?.firstName || 'Valued Donor'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{userData?.userType?.toUpperCase() || 'DONOR'}</Text>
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
              <Text style={styles.infoText}>{userData.location.toUpperCase()}</Text>
            </View>
          )}
        </View>

        {/* Support & Community Section */}
        <Text style={styles.sectionHeader}>Support & Resources</Text>
        <View style={styles.menuCard}>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => Linking.openURL('tel:8317579761')}
          >
            <View style={styles.menuLeft}>
              <HelpCircle size={18} color={COLORS.primary} style={{ marginRight: 10 }} />
              <Text style={styles.menuText}>Community Helpline (8317579761)</Text>
            </View>
            <ExternalLink size={16} color={COLORS.textMuted} />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => Alert.alert('Privacy & Safety', 'Hungry Saver protects all user data and verifies volunteers to ensure community safety.')}
          >
            <View style={styles.menuLeft}>
              <ShieldCheck size={18} color={COLORS.success} style={{ marginRight: 10 }} />
              <Text style={styles.menuText}>Safety Guidelines & Verification</Text>
            </View>
            <FileText size={16} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Sign out button */}
        <CustomButton
          title="Sign Out"
          onPress={handleLogout}
          variant="danger"
          size="lg"
          style={{ marginTop: 24 }}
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
    marginBottom: 24,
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
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginTop: 6,
  },
  roleText: {
    color: COLORS.primary,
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
  menuCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  menuDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});
