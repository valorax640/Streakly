import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getHabits} from '../utils/storage';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const ProfileScreen = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    joinDate: new Date().toLocaleDateString(),
  });
  const [habits, setHabits] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [tempProfile, setTempProfile] = useState(profile);

  useEffect(() => {
    loadProfile();
    loadHabits();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('userProfile');
      if (savedProfile) {
        const parsedProfile = JSON.parse(savedProfile);
        setProfile(parsedProfile);
        setTempProfile(parsedProfile);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const loadHabits = async () => {
    try {
      const habitsData = await getHabits();
      setHabits(habitsData);
    } catch (error) {
      console.error('Error loading habits:', error);
    }
  };

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(tempProfile));
      setProfile(tempProfile);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    }
  };

  const cancelEdit = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  const calculateStats = () => {
    const totalHabits = habits.length;
    const totalCompletions = habits.reduce((total, habit) => 
      total + (habit.completedDates ? habit.completedDates.length : 0), 0
    );
    const longestStreak = Math.max(...habits.map(habit => habit.streak || 0), 0);
    const activeHabits = habits.filter(habit => habit.streak > 0).length;

    return {
      totalHabits,
      totalCompletions,
      longestStreak,
      activeHabits,
    };
  };

  const stats = calculateStats();

  const StatCard = ({icon, title, value, color = COLORS.primary}) => (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, {backgroundColor: color + '15'}]}>
        <Icon name={icon} size={24} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Icon name="person" size={48} color={COLORS.white} />
          </View>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => setIsEditing(!isEditing)}
          >
            <Icon name={isEditing ? "close" : "edit"} size={16} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {isEditing ? (
          <View style={styles.editForm}>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              value={tempProfile.name}
              onChangeText={(text) => setTempProfile({...tempProfile, name: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Your email"
              value={tempProfile.email}
              onChangeText={(text) => setTempProfile({...tempProfile, email: text})}
              keyboardType="email-address"
            />
            <View style={styles.editButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelEdit}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{profile.name || 'Your Name'}</Text>
            <Text style={styles.userEmail}>{profile.email || 'your.email@example.com'}</Text>
            <Text style={styles.joinDate}>Member since {profile.joinDate}</Text>
          </View>
        )}
      </View>

      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Statistics</Text>
        <View style={styles.statsGrid}>
          <StatCard
            icon="track-changes"
            title="Total Habits"
            value={stats.totalHabits}
            color={COLORS.primary}
          />
          <StatCard
            icon="local-fire-department"
            title="Longest Streak"
            value={stats.longestStreak}
            color={COLORS.warning}
          />
          <StatCard
            icon="check-circle"
            title="Total Completions"
            value={stats.totalCompletions}
            color={COLORS.success}
          />
          <StatCard
            icon="trending-up"
            title="Active Habits"
            value={stats.activeHabits}
            color={COLORS.info}
          />
        </View>
      </View>

      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievementsList}>
          <View style={[styles.achievement, stats.totalHabits >= 1 && styles.achievementUnlocked]}>
            <Icon 
              name="star" 
              size={24} 
              color={stats.totalHabits >= 1 ? COLORS.warning : COLORS.lightGray} 
            />
            <View style={styles.achievementText}>
              <Text style={[styles.achievementTitle, stats.totalHabits >= 1 && styles.achievementTitleUnlocked]}>
                First Steps
              </Text>
              <Text style={styles.achievementDescription}>Create your first habit</Text>
            </View>
            {stats.totalHabits >= 1 && (
              <Icon name="check-circle" size={20} color={COLORS.success} />
            )}
          </View>

          <View style={[styles.achievement, stats.longestStreak >= 7 && styles.achievementUnlocked]}>
            <Icon 
              name="local-fire-department" 
              size={24} 
              color={stats.longestStreak >= 7 ? COLORS.warning : COLORS.lightGray} 
            />
            <View style={styles.achievementText}>
              <Text style={[styles.achievementTitle, stats.longestStreak >= 7 && styles.achievementTitleUnlocked]}>
                Week Warrior
              </Text>
              <Text style={styles.achievementDescription}>Maintain a 7-day streak</Text>
            </View>
            {stats.longestStreak >= 7 && (
              <Icon name="check-circle" size={20} color={COLORS.success} />
            )}
          </View>

          <View style={[styles.achievement, stats.totalHabits >= 5 && styles.achievementUnlocked]}>
            <Icon 
              name="emoji-events" 
              size={24} 
              color={stats.totalHabits >= 5 ? COLORS.warning : COLORS.lightGray} 
            />
            <View style={styles.achievementText}>
              <Text style={[styles.achievementTitle, stats.totalHabits >= 5 && styles.achievementTitleUnlocked]}>
                Habit Master
              </Text>
              <Text style={styles.achievementDescription}>Create 5 different habits</Text>
            </View>
            {stats.totalHabits >= 5 && (
              <Icon name="check-circle" size={20} color={COLORS.success} />
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 60,
    paddingBottom: SPACING.xl,
    alignItems: 'center',
    borderBottomLeftRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: BORDER_RADIUS.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white + '80',
    marginBottom: SPACING.xs,
  },
  joinDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.white + '60',
  },
  editForm: {
    width: '80%',
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    marginBottom: SPACING.sm,
  },
  editButtons: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  cancelButton: {
    flex: 1,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.white,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  saveButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  statsSection: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  statTitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  achievementsSection: {
    padding: SPACING.lg,
    paddingTop: 0,
  },
  achievementsList: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    opacity: 0.5,
  },
  achievementUnlocked: {
    opacity: 1,
  },
  achievementText: {
    flex: 1,
    marginLeft: SPACING.md,
  },
  achievementTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.lightGray,
  },
  achievementTitleUnlocked: {
    color: COLORS.textPrimary,
  },
  achievementDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default ProfileScreen;