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
import { Users, MapPin, User, AlertCircle } from 'lucide-react-native';

export default function VolunteerCommunityCallsScreen() {
  const { userData } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);

  const volunteerCity = userData?.location || 'vijayawada';

  useEffect(() => {
    if (!volunteerCity) return;
    const unsub = subscribeToVolunteerTasks(volunteerCity, (list) => {
      const communityCalls = list.filter(t => t.taskType === 'request');
      setTasks(communityCalls);
      setLoading(false);
    });
    return () => unsub();
  }, [volunteerCity]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Verify Community Calls"
        subtitle={`Calls in ${volunteerCity.toUpperCase()}`}
        onOpenChatbot={() => setShowChatbot(true)}
      />

      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Volunteers perform ground checks, verify genuine needs, and unlock requests for donor fulfillment.
        </Text>
      </View>

      {loading ? (
        <LoadingSpinner message="Loading community verification queue..." />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<Users size={32} color={COLORS.info} />}
              title="No Pending Calls"
              description={`No unverified community requests in ${volunteerCity.toUpperCase()} right now.`}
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
                <View style={styles.infoRow}>
                  <User size={15} color={COLORS.textSecondary} style={{ marginRight: 6 }} />
                  <Text style={styles.infoText}>Beneficiary: {item.beneficiaryName}</Text>
                </View>
                {item.urgency && (
                  <View style={styles.infoRow}>
                    <AlertCircle size={15} color={item.urgency === 'high' ? COLORS.danger : COLORS.warning} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>Urgency: {item.urgency.toUpperCase()}</Text>
                  </View>
                )}
              </View>

              <CustomButton
                title="Inspect & Process Call"
                onPress={() => setSelectedTask(item)}
                size="md"
                style={{ marginTop: 14 }}
              />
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
  banner: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderColor: COLORS.info,
    borderWidth: 1,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
  },
  bannerText: {
    color: COLORS.info,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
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
    marginBottom: 14,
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
    marginBottom: 12,
  },
  infoBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
});
