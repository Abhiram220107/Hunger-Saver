import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, ALLOWED_CITIES } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { UserRole } from '../../src/types';
import { CustomInput } from '../../src/components/ui/CustomInput';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { SelectPicker, PickerOption } from '../../src/components/ui/SelectPicker';
import { 
  HeartHandshake, 
  User, 
  Mail, 
  Lock, 
  Phone, 
  GraduationCap, 
  MapPin, 
  ArrowLeft, 
  AlertCircle, 
  ShieldCheck, 
  Heart, 
  Users 
} from 'lucide-react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();

  const [role, setRole] = useState<UserRole>('donor');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [location, setLocation] = useState('VIJAYAWADA');
  const [contactNumber, setContactNumber] = useState('');
  const [education, setEducation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cityOptions: PickerOption[] = ALLOWED_CITIES.map(c => ({
    label: c,
    value: c.toLowerCase(),
  }));

  const handleRegister = async () => {
    if (!firstName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (role === 'volunteer') {
      if (!location.trim()) {
        setError('Please select your city.');
        return;
      }
      if (!contactNumber.trim()) {
        setError('Please provide your contact phone number.');
        return;
      }
      if (!education.trim()) {
        setError('Please enter your educational qualification.');
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      await register({
        email: email.trim(),
        password,
        firstName: firstName.trim(),
        userType: role,
        location: location.toLowerCase().trim(),
        contactNumber: contactNumber.trim(),
        education: education.trim(),
      });

      if (role === 'volunteer') {
        router.replace('/(auth)/pending-approval');
      } else if (role === 'community') {
        router.replace('/(community)');
      } else {
        router.replace('/(donor)');
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Back Button */}
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            }}
            activeOpacity={0.8}
          >
            <ArrowLeft size={22} color={COLORS.textPrimary} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.headerBox}>
            <Image 
              source={require('../../assets/logo.png')} 
              style={styles.logoImage} 
              resizeMode="contain" 
            />
            <Text style={styles.title}>Join Hungry Saver</Text>
            <Text style={styles.subtitle}>Select your role and create an account</Text>
          </View>

          {/* Role Picker Tabs */}
          <View style={styles.roleTabsContainer}>
            <TouchableOpacity 
              style={[styles.roleTab, role === 'donor' && styles.roleTabActive]}
              onPress={() => setRole('donor')}
            >
              <Heart size={18} color={role === 'donor' ? COLORS.primary : COLORS.textMuted} />
              <Text style={[styles.roleTabText, role === 'donor' && styles.roleTabTextActive]}>
                Donor
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.roleTab, role === 'volunteer' && styles.roleTabActive]}
              onPress={() => setRole('volunteer')}
            >
              <ShieldCheck size={18} color={role === 'volunteer' ? COLORS.primary : COLORS.textMuted} />
              <Text style={[styles.roleTabText, role === 'volunteer' && styles.roleTabTextActive]}>
                Volunteer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.roleTab, role === 'community' && styles.roleTabActive]}
              onPress={() => setRole('community')}
            >
              <Users size={18} color={role === 'community' ? COLORS.primary : COLORS.textMuted} />
              <Text style={[styles.roleTabText, role === 'community' && styles.roleTabTextActive]}>
                Community
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            {error ? (
              <View style={styles.errorBox}>
                <AlertCircle size={18} color={COLORS.danger} style={{ marginRight: 8 }} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <CustomInput
              label="Full Name *"
              placeholder="Enter your name"
              value={firstName}
              onChangeText={(t) => { setFirstName(t); setError(''); }}
              leftIcon={<User size={18} color={COLORS.textSecondary} />}
            />

            <CustomInput
              label="Email Address *"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
              leftIcon={<Mail size={18} color={COLORS.textSecondary} />}
            />

            {/* Volunteer Dynamic Fields */}
            {role === 'volunteer' && (
              <View style={styles.volunteerFieldsSection}>
                <View style={styles.volunteerNoticeBox}>
                  <ShieldCheck size={18} color={COLORS.primary} style={{ marginRight: 8 }} />
                  <Text style={styles.volunteerNoticeText}>
                    Volunteers coordinate pickups in their local city and are verified by Admin before taking tasks.
                  </Text>
                </View>

                <SelectPicker
                  label="Assigned Operating City *"
                  value={location.toLowerCase()}
                  options={cityOptions}
                  onSelect={setLocation}
                />

                <CustomInput
                  label="Contact Phone Number *"
                  placeholder="10-digit mobile number"
                  keyboardType="phone-pad"
                  value={contactNumber}
                  onChangeText={setContactNumber}
                  leftIcon={<Phone size={18} color={COLORS.textSecondary} />}
                />

                <CustomInput
                  label="Educational Qualification *"
                  placeholder="e.g. B.Tech / Graduate / Student"
                  value={education}
                  onChangeText={setEducation}
                  leftIcon={<GraduationCap size={18} color={COLORS.textSecondary} />}
                />
              </View>
            )}

            <CustomInput
              label="Password *"
              placeholder="Min. 6 characters"
              isPassword
              value={password}
              onChangeText={(t) => { setPassword(t); setError(''); }}
              leftIcon={<Lock size={18} color={COLORS.textSecondary} />}
            />

            <CustomInput
              label="Confirm Password *"
              placeholder="Re-enter your password"
              isPassword
              value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); setError(''); }}
              leftIcon={<Lock size={18} color={COLORS.textSecondary} />}
            />

            <CustomButton
              title={role === 'volunteer' ? 'Submit Volunteer Application' : 'Create Account'}
              onPress={handleRegister}
              loading={loading}
              size="lg"
              style={{ marginTop: 10 }}
            />
          </View>

          {/* Footer Link */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={styles.loginLinkText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 12,
  },
  title: {
    textAlign: 'center',
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  roleTabsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  roleTabActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  roleTabText: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
  roleTabTextActive: {
    color: COLORS.primary,
  },
  formCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 20,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    flex: 1,
    fontWeight: '600',
  },
  volunteerFieldsSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16,
    marginBottom: 8,
  },
  volunteerNoticeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryMuted,
    borderColor: 'rgba(252, 128, 25, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  volunteerNoticeText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600',
    flex: 1,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  loginLinkText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
  },
});
