import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { ShieldCheck, Mail, Server, Database, LogOut, CheckCircle2 } from 'lucide-react-native';

export default function AdminSettingsScreen() {
  const router = useRouter();
  const { userData, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert('Admin Sign Out', 'Confirm logging out of administrative session?', [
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
      <HeaderBar title="Admin Settings" subtitle="System configuration & access" />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <ShieldCheck size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.userName}>{userData?.firstName || 'System Administrator'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>SUPER ADMIN</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Mail size={16} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>{userData?.email || 'hungrysaver198@gmail.com'}</Text>
          </View>
        </View>

        {/* Backend & Firebase Status */}
        <Text style={styles.sectionHeader}>System Environment</Text>
        <View style={styles.systemCard}>
          <View style={styles.sysRow}>
            <Database size={16} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.sysLabel}>Firestore Database:</Text>
            <View style={styles.onlineTag}>
              <CheckCircle2 size={12} color={COLORS.success} style={{ marginRight: 4 }} />
              <Text style={styles.onlineText}>hungrysaver-41b9e (ONLINE)</Text>
            </View>
          </View>

          <View style={styles.dividerSmall} />

          <View style={styles.sysRow}>
            <Server size={16} color={COLORS.info} style={{ marginRight: 8 }} />
            <Text style={styles.sysLabel}>Image Delivery:</Text>
            <Text style={styles.sysValue}>ImgBB High-Speed API</Text>
          </View>
        </View>

        {/* Sign out */}
        <CustomButton
          title="Sign Out of Admin Session"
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
  systemCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  sysRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sysLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    flex: 1,
  },
  sysValue: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  dividerSmall: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  onlineTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  onlineText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
  },
});
