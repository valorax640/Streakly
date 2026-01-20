import AsyncStorage from '@react-native-async-storage/async-storage';

const HABITS_KEY = '@streakly_habits';
const COMPLETIONS_KEY = '@streakly_completions';

export const saveHabits = async (habits) => {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    return true;
  } catch (error) {
    console.error('Error saving habits:', error);
    return false;
  }
};

export const loadHabits = async () => {
  try {
    const data = await AsyncStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading habits:', error);
    return [];
  }
};

export const saveCompletions = async (completions) => {
  try {
    await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
    return true;
  } catch (error) {
    console.error('Error saving completions:', error);
    return false;
  }
};

export const loadCompletions = async () => {
  try {
    const data = await AsyncStorage.getItem(COMPLETIONS_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error loading completions:', error);
    return {};
  }
};

export const addHabit = async (habit) => {
  const habits = await loadHabits();
  const newHabit = {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    ...habit,
  };
  habits.push(newHabit);
  await saveHabits(habits);
  return newHabit;
};

export const deleteHabit = async (habitId) => {
  const habits = await loadHabits();
  const filtered = habits.filter(h => h.id !== habitId);
  await saveHabits(filtered);
  
  // Also clean up completions
  const completions = await loadCompletions();
  delete completions[habitId];
  await saveCompletions(completions);
};

export const toggleCompletion = async (habitId, date) => {
  const completions = await loadCompletions();
  
  if (!completions[habitId]) {
    completions[habitId] = [];
  }
  
  const index = completions[habitId].indexOf(date);
  
  if (index > -1) {
    completions[habitId].splice(index, 1);
  } else {
    completions[habitId].push(date);
  }
  
  await saveCompletions(completions);
  return completions;
};

export const isHabitCompletedOnDate = (completions, habitId, date) => {
  if (!completions[habitId]) return false;
  return completions[habitId].includes(date);
};

export const calculateStreak = (completions, habitId) => {
  if (!completions[habitId] || completions[habitId].length === 0) {
    return 0;
  }
  
  const dates = completions[habitId]
    .map(d => new Date(d))
    .sort((a, b) => b - a);
  
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  let checkDate = new Date(today);
  
  for (let date of dates) {
    date.setHours(0, 0, 0, 0);
    
    if (date.getTime() === checkDate.getTime()) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else if (date.getTime() < checkDate.getTime()) {
      break;
    }
  }
  
  return streak;
};