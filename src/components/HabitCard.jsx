import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import StreakBadge from './StreakBadge';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const HabitCard = ({habit, streak, isCompleted, onToggle, onPress}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      activeOpacity={0.7}>
      <View style={styles.leftSection}>
        <TouchableOpacity
          onPress={onToggle}
          style={[
            styles.checkbox,
            isCompleted && styles.checkboxCompleted,
          ]}>
          {isCompleted && (
            <Icon name="check" size={20} color={COLORS.white} />
          )}
        </TouchableOpacity>
        
        <View style={styles.iconContainer}>
          <Icon name={habit.icon} size={28} color={COLORS.primary} />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>{habit.name}</Text>
          <Text style={styles.subtitle}>
            {isCompleted ? 'Completed today' : 'Not completed yet'}
          </Text>
        </View>
      </View>
      
      <StreakBadge streak={streak} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  checkboxCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs / 2,
  },
  subtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default HabitCard;