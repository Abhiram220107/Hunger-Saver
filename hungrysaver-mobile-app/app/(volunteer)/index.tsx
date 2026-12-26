import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/constants/theme';
import { useAuth } from '../../src/contexts/AuthContext';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { MetricCard } from '../../src/components/ui/MetricCard';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { CustomButton } from '../../src/components/ui/CustomButton';
import { TaskActionModal } from '../../src/components/modals/TaskActionModal';
import { ChatbotModal } from '../../src/components/modals/ChatbotModal';
import { subscribeToVolunteerTasks } from '../../src/services/firestoreService';
import { TaskItem } from '../../src/types';
import { 
  ShieldCheck, 
  Gift, 
  Users, 
  MapPin, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  Navigation, 
  Sparkles 
} from 'lucide-react-native';

export default function VolunteerHomeScreen() {
  const router = useRouter();
  const { userData, currentUser } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [showChatbot, setShowChatbot] = useState(false);

  const volunteerCity = userData?.location || 'vijayawada';

  useEffect(() => {
    if (!volunteerCity) return;
    const unsub = subscribeToVolunteerTasks(volunteerCity, (list) => {
      setTasks(list);
    });
    return () => unsub();
  }, [volunteerCity]);

  const availableTasks = tasks.filter(t => t.status.toUpperCase() === 'PENDING');
  const myActiveTasks = tasks.filter(t => t.assignedTo === currentUser?.uid && t.status.toLowerCase() !== 'delivered' && t.status !== 'REJECTED_BY_VOLUNTEER' && t.status !== 'completed');
  const myCompletedTasks = tasks.filter(t => t.assignedTo === currentUser?.uid && (t.status.toLowerCase() === 'delivered' || t.status === 'completed' || t.status === 'APPROVED_BY_VOLUNTEER'));

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Volunteer Dashboard"
        subtitle={`Active in ${volunteerCity.toUpperCase()}`}
        onOpenChatbot={() => setShowChatbot(true)}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* City Status Banner */}
        <View style={styles.cityBanner}>
          <View style={styles.cityBadge}>
            <MapPin size={16} color="#FFFFFF" />
            <Text style={styles.cityBadgeText}>{volunteerCity.toUpperCase()} CHAPTER</Text>
          </View>
          <Text style={styles.bannerTitle}>Ready for Duty, {userData?.firstName || 'Volunteer'}!</Text>
          <Text style={styles.bannerSubtitle}>
            Tasks posted in {volunteerCity.toUpperCase()} appear in your feed instantly for pickup & validation.
          </Text>
        </View>

        {/* Metric Cards */}
        <Text style={styles.sectionHeader}>Your City Operation Stats</Text>
        <View style={styles.metricsRow}>
          <MetricCard
            title="Available in City"
            value={availableTasks.length}
            icon={<Gift size={18} color={COLORS.warning} />}
            subtitle="Needs pickup/check"
            color={COLORS.warning}
          />
          <MetricCard
            title="My Active Tasks"
            value={myActiveTasks.length}
            icon={<Clock size={18} color={COLORS.primary} />}
            subtitle="In progress"
            color={COLORS.primary}
          />
          <MetricCard
            title="Missions Done"
            value={myCompletedTasks.length}
            icon={<CheckCircle2 size={18} color={COLORS.success} />}
            subtitle="Completed"
            color={COLORS.success}
          />
        </View>

        {/* Quick Pipelines Nav */}
        <View style={styles.pipelinesRow}>
          <TouchableOpacity 
            style={styles.pipelineCard}
            onPress={() => router.push('/(volunteer)/available')}
            activeOpacity={0.85}
          >
            <View style={[styles.pipelineIconBox, { backgroundColor: COLORS.primaryMuted }]}>
              <Gift size={20} color={COLORS.primary} />
            </View>
            <Text style={styles.pipelineTitle}>Donation Pickups</Text>
            <Text style={styles.pipelineDesc}>{availableTasks.filter(t => t.taskType === 'donation').length} Pickups Waiting</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.pipelineCard}
            onPress={() => router.push('/(volunteer)/community-tasks')}
            activeOpacity={0.85}
          >
            <View style={[styles.pipelineIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Users size={20} color={COLORS.info} />
            </View>
            <Text style={styles.pipelineTitle}>Verify Requests</Text>
            <Text style={styles.pipelineDesc}>{availableTasks.filter(t => t.taskType === 'request').length} Calls to Inspect</Text>
          </TouchableOpacity>
        </View>

        {/* Urgent Action Feed */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeader}>Immediate City Tasks</Text>
          <Text style={styles.badgeCity}>{volunteerCity.toUpperCase()}</Text>
        </View>

        {availableTasks.length === 0 ? (
          <View style={styles.emptyCard}>
            <ShieldCheck size={32} color={COLORS.success} style={{ marginBottom: 8 }} />
            <Text style={styles.emptyTitle}>All Caught Up!</Text>
            <Text style={styles.emptyDesc}>No pending pickups or unassigned requests in {volunteerCity.toUpperCase()} right now.</Text>
          </View>
        ) : (
          availableTasks.slice(0, 4).map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={styles.taskCard}
              onPress={() => setSelectedTask(item)}
              activeOpacity={0.85}
            >
              <View style={styles.taskCardHeader}>
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>
                    {item.taskType === 'donation' ? '🎁 DONATION PICKUP' : '👥 COMMUNITY CALL'}
                  </Text>
                </View>
                <StatusBadge status={item.status} />
              </View>

              <Text style={styles.taskTitle}>{item.initiative.toUpperCase()}</Text>
              <Text style={styles.taskDesc} numberOfLines={2}>{item.description}</Text>

              <View style={styles.locationRow}>
                <MapPin size={14} color={COLORS.primary} style={{ marginRight: 6 }} />
                <Text style={styles.locationText} numberOfLines={1}>{item.address}</Text>
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.actionPrompt}>Tap to View & Accept Task</Text>
                <ArrowRight size={16} color={COLORS.primary} />
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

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
  container: {
    flex: 1,
    backgroundColor: COLORS.bgDark,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  cityBanner: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
  cityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  cityBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 4,
  },
  bannerTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '900',
  },
  bannerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  sectionHeader: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  metricsRow: {
    flexDirection: 'row',
    marginHorizontal: -4,
    marginBottom: 16,
  },
  pipelinesRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  pipelineCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 4,
  },
  pipelineIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  pipelineTitle: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  pipelineDesc: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 12,
  },
  badgeCity: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  taskCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  taskCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  typeBadge: {
    backgroundColor: COLORS.bgInput,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  typeBadgeText: {
    color: COLORS.textSecondary,
    fontSize: 10,
    fontWeight: '800',
  },
  taskTitle: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  taskDesc: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 10,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    color: COLORS.textMuted,
    fontSize: 12,
    flex: 1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
  },
  actionPrompt: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
});
