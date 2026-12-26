import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Linking 
} from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { TaskActionModal } from '../../src/components/modals/TaskActionModal';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToVolunteerTasks } from '../../src/services/firestoreService';
import { TaskItem } from '../../src/types';
import { ClipboardCheck, MapPin, Navigation, Phone, User, Clock } from 'lucide-react-native';

export default function VolunteerMyTasksScreen() {
  const { userData, currentUser } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);

  const volunteerCity = userData?.location || 'vijayawada';

  useEffect(() => {
    if (!volunteerCity || !currentUser?.uid) return;
    const unsub = subscribeToVolunteerTasks(volunteerCity, (list) => {
      // Filter for active tasks assigned to this volunteer
      const myTasks = list.filter(t => 
        t.assignedTo === currentUser.uid && 
        t.status.toLowerCase() !== 'delivered' && 
        t.status !== 'completed' &&
        t.status !== 'REJECTED_BY_VOLUNTEER'
      );
      setTasks(myTasks);
      setLoading(false);
    });
    return () => unsub();
  }, [volunteerCity, currentUser]);

  const openNavigation = (address: string) => {
    const addressQuery = encodeURIComponent(`${address}, ${volunteerCity}`);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${addressQuery}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="My Active Tasks"
        subtitle="Manage assigned pickups & verifications"
        onOpenChatbot={() => setShowChatbot(true)}
      />

      {loading ? (
        <LoadingSpinner message="Fetching your active missions..." />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<ClipboardCheck size={32} color={COLORS.primary} />}
              title="No In-Progress Tasks"
              description="You have no active tasks currently. Browse available pickups or community calls to take on a task."
            />
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.headerTitleContainer}>
                  <Text style={styles.initiative} numberOfLines={1}>{item.initiative.toUpperCase()}</Text>
                  <Text style={styles.typeText} numberOfLines={1}>
                    {item.taskType === 'donation' ? '🎁 DONATION MISSION' : '👥 VERIFICATION MISSION'}
                  </Text>
                </View>
                <StatusBadge status={item.status} />
              </View>

              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.infoBox}>
                <View style={styles.infoRow}>
                  <MapPin size={15} color={COLORS.primary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>{item.address}</Text>
                </View>

                {item.donorContact && (
                  <View style={styles.infoRow}>
                    <Phone size={15} color={COLORS.success} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Contact: {item.donorContact} ({item.donorName})</Text>
                  </View>
                )}

                {item.beneficiaryContact && (
                  <View style={styles.infoRow}>
                    <Phone size={15} color={COLORS.success} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Beneficiary: {item.beneficiaryContact} ({item.beneficiaryName})</Text>
                  </View>
                )}
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  style={styles.navBtn}
                  onPress={() => openNavigation(item.address)}
                >
                  <Navigation size={15} color="#FFFFFF" />
                  <Text style={styles.navBtnText}>Navigate</Text>
                </TouchableOpacity>

                <CustomButton
                  title="Update Mission Status"
                  onPress={() => setSelectedTask(item)}
                  size="sm"
                  style={{ flex: 1, marginLeft: 8 }}
                />
              </View>
            </View>
          )}
        />
      )}

      {/* Task Action Modal */}
      <TaskActionModal
        visible={!!selectedTask}
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onSuccess={() => setSelectedTask(null)}
      />

      <ChatbotModal visible={showChatbot} onClose={() => setShowChatbot(false)} />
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
    borderColor: 'rgba(252, 128, 25, 0.3)',
    borderWidth: 1.5,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  headerTitleContainer: {
    flex: 1,
    marginRight: 10,
  },
  initiative: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '900',
  },
  typeText: {
    color: COLORS.textMuted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  desc: {
    color: COLORS.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },
  navBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 4,
  },
});
