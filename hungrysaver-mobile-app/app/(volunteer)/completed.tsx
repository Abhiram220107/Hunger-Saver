import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  Modal 
} from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { subscribeToVolunteerTasks } from '../../src/services/firestoreService';
import { TaskItem } from '../../src/types';
import { CheckCircle2, MapPin, User, X, Sparkles } from 'lucide-react-native';

export default function VolunteerCompletedTasksScreen() {
  const { userData, currentUser } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProof, setSelectedProof] = useState<string | null>(null);

  const volunteerCity = userData?.location || 'vijayawada';

  useEffect(() => {
    if (!volunteerCity || !currentUser?.uid) return;
    const unsub = subscribeToVolunteerTasks(volunteerCity, (list) => {
      const completed = list.filter(t => 
        t.assignedTo === currentUser.uid && 
        (t.status.toLowerCase() === 'delivered' || t.status === 'completed' || t.status === 'APPROVED_BY_VOLUNTEER')
      );
      setTasks(completed);
      setLoading(false);
    });
    return () => unsub();
  }, [volunteerCity, currentUser]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Completed Tasks"
        subtitle="Your volunteer mission history"
      />

      <View style={styles.badgeBox}>
        <Sparkles size={20} color={COLORS.primary} />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.badgeTitle}>{tasks.length} Missions Accomplished</Text>
          <Text style={styles.badgeSubtitle}>Every completed task made your city stronger</Text>
        </View>
      </View>

      {loading ? (
        <LoadingSpinner message="Loading task history..." />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<CheckCircle2 size={32} color={COLORS.success} />}
              title="No Completed Tasks Yet"
              description="Complete your active pickup or verification tasks to build your mission track record."
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.initiative}>{item.initiative.toUpperCase()}</Text>
                <StatusBadge status={item.status} />
              </View>

              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={15} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>{item.address}</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgDarkest,
  },
  badgeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 14,
    borderRadius: 16,
  },
  badgeTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  badgeSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  initiative: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  desc: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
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
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
});
