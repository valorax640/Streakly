import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const StreakBadge = ({streak}) => {
  const getStreakColor = () => {
    if (streak >= 30) return COLORS.success;
    if (streak >= 7) return COLORS.warning;
    return COLORS.primary;
  };

  return (
    <View style={[styles.container, {backgroundColor: getStreakColor()}]}>
      <Icon name="local-fire-department" size={20} color={COLORS.white} />
      <Text style={styles.text}>{streak}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
  },
  text: {
    color: COLORS.white,
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
  },
});

export default StreakBadge;