import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  TextInput 
} from 'react-native';
import { COLORS } from '../../src/constants/theme';
import { HeaderBar } from '../../src/components/ui/HeaderBar';
import { StatusBadge } from '../../src/components/ui/StatusBadge';
import { EmptyState } from '../../src/components/ui/EmptyState';
import { LoadingSpinner } from '../../src/components/ui/LoadingSpinner';
import { subscribeToAllUsers } from '../../src/services/firestoreService';
import { UserData, UserRole } from '../../src/types';
import { Users, Search, Mail, MapPin, Phone, GraduationCap } from 'lucide-react-native';

export default function AdminUsersScreen() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  useEffect(() => {
    const unsub = subscribeToAllUsers((list) => {
      setUsers(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.userType === roleFilter;
    const query = searchText.toLowerCase().trim();
    const matchesSearch = 
      !query || 
      u.firstName.toLowerCase().includes(query) || 
      u.email.toLowerCase().includes(query) ||
      (u.location && u.location.toLowerCase().includes(query));
    return matchesRole && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="User Directory"
        subtitle={`${users.length} registered accounts`}
      />

      {/* Search Box */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={18} color={COLORS.textMuted} style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search by name, email, city..."
            placeholderTextColor={COLORS.textMuted}
            value={searchText}
            onChangeText={setSearchText}
            style={styles.searchInput}
          />
        </View>
      </View>

      {/* Role Filter Chips */}
      <View style={styles.filterRow}>
        {(['all', 'volunteer', 'donor', 'community', 'admin'] as const).map((r) => {
          const isActive = roleFilter === r;
          return (
            <TouchableOpacity
              key={r}
              style={[styles.filterChip, isActive && styles.filterChipActive]}
              onPress={() => setRoleFilter(r)}
            >
              <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                {r.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <LoadingSpinner message="Scanning user directory..." />
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.uid}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon={<Users size={32} color={COLORS.primary} />}
              title="No Users Found"
              description="No user accounts match the current filters."
            />
          }
          renderItem={({ item }) => (
            <View style={styles.userCard}>
              <View style={styles.userTop}>
                <View style={styles.userAvatar}>
                  <Text style={styles.avatarText}>{item.firstName.charAt(0).toUpperCase()}</Text>
                </View>
                <View style={styles.userMeta}>
                  <Text style={styles.userName}>{item.firstName}</Text>
                  <Text style={styles.userEmail}>{item.email}</Text>
                </View>
                <View style={styles.roleChip}>
                  <Text style={styles.roleChipText}>{item.userType.toUpperCase()}</Text>
                </View>
              </View>

              <View style={styles.infoBox}>
                {item.location && (
                  <View style={styles.infoRow}>
                    <MapPin size={14} color={COLORS.primary} style={{ marginRight: 6 }} />
                    <Text style={styles.infoText}>City: {item.location.toUpperCase()}</Text>
                  </View>
                )}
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
                <View style={styles.infoRow}>
                  <Text style={styles.statusLabel}>Approval Status: </Text>
                  <StatusBadge status={item.status || 'approved'} />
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: COLORS.bgDark,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.bgDark,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    marginRight: 6,
  },
  filterChipActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    color: COLORS.textMuted,
    fontSize: 10,
    fontWeight: '800',
  },
  filterChipTextActive: {
    color: COLORS.primary,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  userCard: {
    backgroundColor: COLORS.bgCard,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  userTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userAvatar: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  userMeta: {
    flex: 1,
  },
  userName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  userEmail: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 1,
  },
  roleChip: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  roleChipText: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  infoBox: {
    backgroundColor: COLORS.bgInput,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  infoText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  statusLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginRight: 6,
  },
});
