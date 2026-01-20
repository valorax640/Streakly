import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  getMonthDays,
  getWeekDays,
  getMonthName,
  isToday,
  formatDate,
} from '../utils/dateUtils';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const CalendarView = ({completions, habitId}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthDays = getMonthDays(year, month);
  const weekDays = getWeekDays();
  
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  
  const isCompleted = (date) => {
    const dateStr = formatDate(date);
    if (!completions[habitId]) return false;
    return completions[habitId].includes(dateStr);
  };
  
  const emptyDays = Array(firstDayOfMonth).fill(null);
  
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={previousMonth} style={styles.navButton}>
          <Icon name="chevron-left" size={28} color={COLORS.primary} />
        </TouchableOpacity>
        
        <Text style={styles.monthText}>
          {getMonthName(month)} {year}
        </Text>
        
        <TouchableOpacity onPress={nextMonth} style={styles.navButton}>
          <Icon name="chevron-right" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.weekDaysContainer}>
        {weekDays.map(day => (
          <Text key={day} style={styles.weekDayText}>
            {day}
          </Text>
        ))}
      </View>
      
      <View style={styles.daysGrid}>
        {emptyDays.map((_, index) => (
          <View key={`empty-${index}`} style={styles.dayCell} />
        ))}
        
        {monthDays.map(date => {
          const completed = isCompleted(date);
          const today = isToday(date);
          
          return (
            <View
              key={date.toString()}
              style={[
                styles.dayCell,
                completed && styles.completedDay,
                today && styles.todayCell,
              ]}>
              <Text
                style={[
                  styles.dayText,
                  completed && styles.completedDayText,
                  today && !completed && styles.todayText,
                ]}>
                {date.getDate()}
              </Text>
            </View>
          );
        })}
      </View>
      
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendBox, styles.completedDay]} />
          <Text style={styles.legendText}>Completed</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendBox, styles.todayCell]} />
          <Text style={styles.legendText}>Today</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  navButton: {
    padding: SPACING.xs,
  },
  monthText: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  weekDaysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.sm,
  },
  weekDayText: {
    width: 40,
    textAlign: 'center',
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.sm,
    marginVertical: 2,
  },
  completedDay: {
    backgroundColor: COLORS.success,
  },
  todayCell: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  dayText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  completedDayText: {
    color: COLORS.white,
    fontWeight: '700',
  },
  todayText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: SPACING.lg / 2,
  },
  legendBox: {
    width: 20,
    height: 20,
    borderRadius: BORDER_RADIUS.sm,
  },
  legendText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
});

export default CalendarView;