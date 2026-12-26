import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  } from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { VolunteerApprovalModal } from '../../src/components/modals/VolunteerApprovalModal';
import { subscribeToPendingVolunteers } from '../../src/services/firestoreService';
import { UserData } from '../../src/types';
import { 
  UserCheck, 
  MapPin, 
  Phone, 
  Mail, 
  GraduationCap, 
  Clock 
} from 'lucide-react-native';

export default function AdminApprovalsScreen() {
  const [volunteers, setVolunteers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVolunteer, setSelectedVolunteer] = useState<UserData | null>(null);

  useEffect(() => {
    const unsub = subscribeToPendingVolunteers((list) => {
      setVolunteers(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Volunteer Approvals"
        subtitle={`${volunteers.length} pending review`}
      />

      {loading ? (
        <LoadingSpinner message="Checking volunteer applications..." />
      ) : (
        <FlatList
          data={volunteers}
          keyExtractor={(item) => item.uid}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<UserCheck size={36} color={COLORS.success} />}
              title="No Pending Applications"
              description="All volunteer applications have been reviewed and processed."
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.firstName.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.headerMeta}>
                  <Text style={styles.name}>{item.firstName}</Text>
                  <Text style={styles.email}>{item.email}</Text>
                </View>
                <View style={styles.pendingBadge}>
                  <Clock size={10} color={COLORS.warning} style={{ marginRight: 3 }} />
                  <Text style={styles.pendingText}>PENDING</Text>
                </View>
              </View>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={14} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Operating City: {item.location?.toUpperCase() || 'N/A'}</Text>
                </View>

                {item.contactNumber && (
                  <View style={styles.infoRow}>
                    <Phone size={14} color={COLORS.success} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Phone: {item.contactNumber}</Text>
                  </View>
                )}

                {item.education && (
                  <View style={styles.infoRow}>
                    <GraduationCap size={14} color={COLORS.purple} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Education: {item.education}</Text>
                  </View>
                )}
              </View>

              <CustomButton
                title="Review & Make Decision"
                onPress={() => setSelectedVolunteer(item)}
                size="sm"
                style={{ marginTop: 12 }}
              />
            </View>
          )}
        />
      )}

      {/* Approval / Rejection Modal */}
      <VolunteerApprovalModal
        visible={!!selectedVolunteer}
        volunteer={selectedVolunteer}
        onClose={() => setSelectedVolunteer(null)}
        onSuccess={() => setSelectedVolunteer(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  headerMeta: {
    flex: 1,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  email: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 1,
  },
  pendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warningMuted,
    borderColor: COLORS.warning,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  pendingText: {
    color: COLORS.warning,
    fontSize: 10,
    fontWeight: '800',
  },
  infoBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});
