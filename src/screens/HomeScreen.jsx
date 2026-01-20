import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import HabitCard from '../components/HabitCard';
import {
  loadHabits,
  loadCompletions,
  toggleCompletion,
  calculateStreak,
  isHabitCompletedOnDate,
} from '../utils/storage';
import {getTodayFormatted} from '../utils/dateUtils';
import {COLORS, SPACING, FONT_SIZES} from '../constants/theme';

const HomeScreen = ({navigation}) => {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const today = getTodayFormatted();

  const loadData = async () => {
    const loadedHabits = await loadHabits();
    const loadedCompletions = await loadCompletions();
    setHabits(loadedHabits);
    setCompletions(loadedCompletions);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, []),
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleToggle = async (habitId) => {
    const newCompletions = await toggleCompletion(habitId, today);
    setCompletions(newCompletions);
  };

  const renderHabit = ({item}) => {
    const streak = calculateStreak(completions, item.id);
    const isCompleted = isHabitCompletedOnDate(completions, item.id, today);

    return (
      <HabitCard
        habit={item}
        streak={streak}
        isCompleted={isCompleted}
        onToggle={() => handleToggle(item.id)}
        onPress={() => navigation.navigate('HabitDetail', {habit: item})}
      />
    );
  };

  const completedToday = habits.filter(h =>
    isHabitCompletedOnDate(completions, h.id, today),
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles. title}>Streakly</Text>
          <Text style={styles.subtitle}>Build Better Habits</Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddHabit')}>
          <Icon name="add" size={28} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      {habits.length > 0 && (
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{habits.length}</Text>
            <Text style={styles.statLabel}>Total Habits</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{completedToday}</Text>
            <Text style={styles.statLabel}>Completed Today</Text>
          </View>
        </View>
      )}

      {habits.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name="emoji-events" size={80} color={COLORS.lightGray} />
          <Text style={styles.emptyTitle}>No Habits Yet</Text>
          <Text style={styles.emptyText}>
            Start building better habits by adding your first one
          </Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => navigation.navigate('AddHabit')}>
            <Text style={styles.emptyButtonText}>Add Your First Habit</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={habits}
          renderItem={renderHabit}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    margin: SPACING.lg,
    padding: SPACING.lg,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.lg,
  },
  list: {
    padding: SPACING.lg,
    paddingTop: 0,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
  },
});

export default HomeScreen;