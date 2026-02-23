import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {getHabits} from '../utils/storage';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const StatisticsScreen = () => {
  const [habits, setHabits] = useState([]);
  const [stats, setStats] = useState({
    totalHabits: 0,
    completedToday: 0,
    longestStreak: 0,
    totalCompletions: 0,
    successRate: 0,
  });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const habitsData = await getHabits();
      setHabits(habitsData);

      const today = new Date().toDateString();
      const completedToday = habitsData.filter(habit => 
        habit.completedDates && habit.completedDates.includes(today)
      ).length;

      const longestStreak = Math.max(...habitsData.map(habit => habit.streak || 0), 0);
      const totalCompletions = habitsData.reduce((total, habit) => 
        total + (habit.completedDates ? habit.completedDates.length : 0), 0
      );

      const totalDays = habitsData.length * 30; // Approximate for demo
      const successRate = totalDays > 0 ? Math.round((totalCompletions / totalDays) * 100) : 0;

      setStats({
        totalHabits: habitsData.length,
        completedToday,
        longestStreak,
        totalCompletions,
        successRate,
      });
    } catch (error) {
      console.error('Error loading statistics:', error);
    }
  };

  const StatCard = ({icon, title, value, subtitle, color = COLORS.primary}) => (
    <View style={[styles.statCard, {borderLeftColor: color}]}>
      <View style={styles.statHeader}>
        <View style={[styles.statIconContainer, {backgroundColor: color + '15'}]}>
          <Icon name={icon} size={24} color={color} />
        </View>
        <Text style={styles.statTitle}>{title}</Text>
      </View>
      <Text style={[styles.statValue, {color}]}>{value}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  );

  const HabitProgress = ({habit}) => {
    const streak = habit.streak || 0;
    const completions = habit.completedDates ? habit.completedDates.length : 0;
    const progressPercentage = Math.min((streak / 30) * 100, 100);

    return (
      <View style={styles.habitProgressCard}>
        <View style={styles.habitProgressHeader}>
          <View style={styles.habitProgressIcon}>
            <Icon name={habit.icon || 'fitness-center'} size={20} color={COLORS.primary} />
          </View>
          <Text style={styles.habitProgressName}>{habit.name}</Text>
        </View>
        <View style={styles.habitProgressStats}>
          <View style={styles.habitProgressStat}>
            <Text style={styles.habitProgressNumber}>{streak}</Text>
            <Text style={styles.habitProgressLabel}>Current Streak</Text>
          </View>
          <View style={styles.habitProgressStat}>
            <Text style={styles.habitProgressNumber}>{completions}</Text>
            <Text style={styles.habitProgressLabel}>Total Done</Text>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressBarFill, 
                {width: `${progressPercentage}%`}
              ]} 
            />
          </View>
          <Text style={styles.progressPercentage}>{Math.round(progressPercentage)}%</Text>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.pageTitle}>Your Progress</Text>
      
      <View style={styles.statsGrid}>
        <StatCard
          icon="track-changes"
          title="Total Habits"
          value={stats.totalHabits}
          color={COLORS.primary}
        />
        <StatCard
          icon="today"
          title="Completed Today"
          value={stats.completedToday}
          subtitle={`of ${stats.totalHabits} habits`}
          color={COLORS.success}
        />
        <StatCard
          icon="local-fire-department"
          title="Longest Streak"
          value={stats.longestStreak}
          subtitle="days"
          color={COLORS.warning}
        />
        <StatCard
          icon="emoji-events"
          title="Success Rate"
          value={`${stats.successRate}%`}
          subtitle="overall completion"
          color={COLORS.error}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Total Completions</Text>
        <View style={styles.totalCompletionsCard}>
          <Icon name="check-circle" size={48} color={COLORS.success} />
          <Text style={styles.totalCompletionsNumber}>{stats.totalCompletions}</Text>
          <Text style={styles.totalCompletionsLabel}>Times you've completed habits</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habit Performance</Text>
        {habits.length > 0 ? (
          habits.map((habit, index) => (
            <HabitProgress key={habit.id || index} habit={habit} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Icon name="bar-chart" size={48} color={COLORS.lightGray} />
            <Text style={styles.emptyStateText}>No habits to analyze yet</Text>
            <Text style={styles.emptyStateSubtext}>Create your first habit to see statistics</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  pageTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  statCard: {
    width: (SCREEN_WIDTH - SPACING.lg * 3) / 2,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    marginRight: SPACING.md,
    borderLeftWidth: 4,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  statTitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
    flex: 1,
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  section: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  totalCompletionsCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalCompletionsNumber: {
    fontSize: 48,
    fontWeight: '700',
    color: COLORS.success,
    marginTop: SPACING.sm,
  },
  totalCompletionsLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.xs,
  },
  habitProgressCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  habitProgressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  habitProgressIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  habitProgressName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    flex: 1,
  },
  habitProgressStats: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  habitProgressStat: {
    flex: 1,
    alignItems: 'center',
  },
  habitProgressNumber: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  habitProgressLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: 4,
    marginRight: SPACING.sm,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    minWidth: 40,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
  },
  emptyStateText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
  emptyStateSubtext: {
    fontSize: FONT_SIZES.md,
    color: COLORS.lightGray,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
});

export default StatisticsScreen;