import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  MapPin, 
  GraduationCap, 
  Phone, 
  LogOut, 
  ShieldAlert 
} from 'lucide-react-native';

export default function PendingApprovalScreen() {
  const router = useRouter();
  const { userData, logout, loading } = useAuth();

  // Real-time auto-transition to volunteer dashboard upon admin approval
  useEffect(() => {
    if (!loading && userData) {
      if (userData.status === 'approved') {
        router.replace('/(volunteer)');
      }
    }
  }, [userData, loading]);

  const isRejected = userData?.status === 'rejected';

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Status Header */}
        <View style={styles.headerBox}>
          <View style={[styles.iconBadge, isRejected && styles.iconBadgeRejected]}>
            {isRejected ? (
              <ShieldAlert size={36} color="#FFFFFF" />
            ) : (
              <Clock size={36} color="#FFFFFF" />
            )}
          </View>
          <Text style={styles.title}>
            {isRejected ? 'Application Status: Not Approved' : 'Volunteer Application Under Review'}
          </Text>
          <Text style={styles.subtitle}>
            {isRejected 
              ? 'Your volunteer application could not be approved at this time.'
              : 'Thank you for stepping up to serve your community! Our team reviews volunteer submissions to ensure safe and coordinated operations.'}
          </Text>
        </View>

        {/* Application Summary Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Application Details</Text>

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Status:</Text>
            <View style={[styles.statusPill, isRejected ? styles.pillRejected : styles.pillPending]}>
              <Text style={[styles.statusPillText, isRejected ? styles.textRejected : styles.textPending]}>
                {isRejected ? 'REJECTED' : 'PENDING APPROVAL'}
              </Text>
            </View>
          </View>

          {isRejected && userData?.rejectionReason && (
            <View style={styles.reasonBox}>
              <Text style={styles.reasonTitle}>Feedback from Admin:</Text>
              <Text style={styles.reasonText}>{userData.rejectionReason}</Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <MapPin size={16} color={COLORS.primary} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>Operating City: {userData?.location?.toUpperCase() || 'N/A'}</Text>
          </View>

          <View style={styles.infoRow}>
            <Phone size={16} color={COLORS.success} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>Contact: {userData?.contactNumber || 'N/A'}</Text>
          </View>

          <View style={styles.infoRow}>
            <GraduationCap size={16} color={COLORS.purple} style={{ marginRight: 8 }} />
            <Text style={styles.infoText}>Education: {userData?.education || 'N/A'}</Text>
          </View>
        </View>

        {/* Informational Guidance */}
        {!isRejected && (
          <View style={styles.guidanceBox}>
            <Text style={styles.guidanceTitle}>What Happens Next?</Text>
            <Text style={styles.guidanceDesc}>
              1. An administrator checks your city coverage and contact.{'\n'}
              2. Once approved, this screen will automatically refresh and unlock your city's donation and verification tasks.{'\n'}
              3. You can also leave the app open or re-login anytime.
            </Text>
          </View>
        )}

        {/* Logout Action */}
        <CustomButton
          title="Sign Out"
          onPress={async () => {
            await logout();
            router.replace('/(auth)/login');
          }}
          variant="secondary"
          size="lg"
          style={{ marginTop: 20 }}
          icon={<LogOut size={18} color={COLORS.textPrimary} />}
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
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 20,
  },
  iconBadge: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  iconBadgeRejected: {
    backgroundColor: COLORS.danger,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    paddingHorizontal: 12,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 14,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  pillPending: {
    backgroundColor: COLORS.warningMuted,
    borderColor: COLORS.warning,
  },
  pillRejected: {
    backgroundColor: COLORS.dangerMuted,
    borderColor: COLORS.danger,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '800',
  },
  textPending: {
    color: COLORS.warning,
  },
  textRejected: {
    color: COLORS.danger,
  },
  reasonBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
  },
  reasonTitle: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  reasonText: {
    color: COLORS.textPrimary,
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  guidanceBox: {
    width: '100%',
    backgroundColor: COLORS.primaryMuted,
    borderColor: 'rgba(252, 128, 25, 0.3)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  guidanceTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  guidanceDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
});
