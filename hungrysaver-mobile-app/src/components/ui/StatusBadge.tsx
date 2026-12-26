import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getBadgeConfig = () => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return {
          label: 'Pending',
          bg: COLORS.warningMuted,
          text: COLORS.warning,
          border: COLORS.warning,
        };
      case 'ACCEPTED':
      case 'VOLUNTEER_ACCEPTED':
        return {
          label: 'Accepted',
          bg: COLORS.infoMuted,
          text: COLORS.info,
          border: COLORS.info,
        };
      case 'REACHED_COMMUNITY':
        return {
          label: 'Reached',
          bg: COLORS.purpleMuted,
          text: COLORS.purple,
          border: COLORS.purple,
        };
      case 'APPROVED_BY_VOLUNTEER':
        return {
          label: 'Verified',
          bg: COLORS.successMuted,
          text: COLORS.success,
          border: COLORS.success,
        };
      case 'DONOR_CLAIMED':
        return {
          label: 'Claimed',
          bg: COLORS.primaryMuted,
          text: COLORS.primary,
          border: COLORS.primary,
        };
      case 'PICKED':
        return {
          label: 'Picked Up',
          bg: COLORS.infoMuted,
          text: COLORS.info,
          border: COLORS.info,
        };
      case 'APPROVED':
        return {
          label: 'Approved',
          bg: COLORS.successMuted,
          text: COLORS.success,
          border: COLORS.success,
        };
      case 'DELIVERED':
      case 'COMPLETED':
        return {
          label: 'Delivered',
          bg: COLORS.successMuted,
          text: COLORS.success,
          border: COLORS.success,
        };
      case 'REJECTED':
      case 'REJECTED_BY_VOLUNTEER':
        return {
          label: 'Rejected',
          bg: COLORS.dangerMuted,
          text: COLORS.danger,
          border: COLORS.danger,
        };
      default:
        return {
          label: status || 'Unknown',
          bg: 'rgba(156, 163, 175, 0.15)',
          text: COLORS.textSecondary,
          border: COLORS.border,
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <View style={[styles.badge, { backgroundColor: config.bg, borderColor: config.border }]}>
      <Text style={[styles.badgeText, { color: config.text }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
});
