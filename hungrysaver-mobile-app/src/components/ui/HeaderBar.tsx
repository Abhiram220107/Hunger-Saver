import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Bot, HeartHandshake } from 'lucide-react-native';

interface HeaderBarProps {
  title?: string;
  subtitle?: string;
  onOpenChatbot?: () => void;
  showChatbot?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title = 'Hungry Saver',
  subtitle,
  onOpenChatbot,
  showChatbot = true,
}) => {
  const { userData, logout } = useAuth();

  const getRoleBadge = () => {
    if (!userData) return null;
    const role = userData.userType.toUpperCase();
    return (
      <View style={styles.roleChip}>
        <Text style={styles.roleText}>{role}</Text>
      </View>
    );
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/');
    } catch (e) {
      console.error('Logout error in HeaderBar:', e);
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.leftSection}>
        <View style={styles.logoRow}>
          <Image 
            source={require('../../../assets/logo.png')} 
            style={styles.logoImage} 
            resizeMode="contain" 
          />
          <View style={styles.titleContainer}>
            <Text style={styles.brandTitle} numberOfLines={1} ellipsizeMode="tail">{title}</Text>
            {subtitle ? (
              <Text style={styles.subtitle} numberOfLines={1} ellipsizeMode="tail">{subtitle}</Text>
            ) : userData?.location ? (
              <Text style={styles.locationText} numberOfLines={1} ellipsizeMode="tail">📍 {userData.location.toUpperCase()}</Text>
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.rightSection}>
        {getRoleBadge()}

        {showChatbot && onOpenChatbot && (
          <TouchableOpacity 
            style={styles.actionBtn} 
            onPress={onOpenChatbot}
            activeOpacity={0.8}
          >
            <Bot size={20} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          style={[styles.actionBtn, styles.logoutBtn]} 
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <LogOut size={18} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  leftSection: {
    flex: 1,
    minWidth: 0,
    marginRight: 8,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  logoImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
    flexShrink: 0,
  },
  titleContainer: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  logoIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  brandTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 1,
  },
  locationText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
  },
  roleChip: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 6,
    flexShrink: 0,
  },
  roleText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    flexShrink: 0,
  },
  logoutBtn: {
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
});
