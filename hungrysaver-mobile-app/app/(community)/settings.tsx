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
  HelpCircle, 
  LogOut, 
  ExternalLink 
} from 'lucide-react-native';

export default function CommunitySettingsScreen() {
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
      <HeaderBar title="Community Profile" subtitle="Account details & assistance contact" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>{userData?.firstName || 'Community Member'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>COMMUNITY MEMBER</Text>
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

        {/* Helpline */}
        <TouchableOpacity 
          style={styles.helplineBtn}
          onPress={() => Linking.openURL('tel:8317579761')}
        >
          <HelpCircle size={18} color={COLORS.primary} />
          <Text style={styles.helplineText}>Call Community Support Hotline (8317579761)</Text>
          <ExternalLink size={16} color={COLORS.textMuted} />
        </TouchableOpacity>

        {/* Sign out */}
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
