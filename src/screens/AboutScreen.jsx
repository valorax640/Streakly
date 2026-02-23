import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const AboutScreen = () => {
  const handleOpenLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Icon name="track-changes" size={80} color={COLORS.primary} />
          <Text style={styles.appName}>Streakly</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Streakly</Text>
          <Text style={styles.description}>
            Streakly is a simple and powerful habit tracker designed to help you build positive habits and break bad ones. 
            Track your daily progress, build impressive streaks, and achieve your goals with our intuitive interface.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featureItem}>
            <Icon name="check-circle" size={20} color={COLORS.success} />
            <Text style={styles.featureText}>Simple habit tracking</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="local-fire-department" size={20} color={COLORS.warning} />
            <Text style={styles.featureText}>Streak building and maintenance</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="analytics" size={20} color={COLORS.primary} />
            <Text style={styles.featureText}>Progress analytics</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="notifications" size={20} color={COLORS.error} />
            <Text style={styles.featureText}>Smart reminders</Text>
          </View>
          <View style={styles.featureItem}>
            <Icon name="cloud-sync" size={20} color={COLORS.info} />
            <Text style={styles.featureText}>Data backup and sync</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact & Support</Text>
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => handleOpenLink('mailto:support@streakly.app')}
          >
            <Icon name="email" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>support@streakly.app</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={() => handleOpenLink('https://streakly.app')}
          >
            <Icon name="language" size={20} color={COLORS.primary} />
            <Text style={styles.contactText}>www.streakly.app</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Developer</Text>
          <Text style={styles.description}>
            Made with ❤️ by the Streakly Team
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2026 Streakly. All rights reserved.
          </Text>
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
  content: {
    padding: SPACING.lg,
  },
  logoContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  appName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.md,
  },
  version: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginLeft: SPACING.sm,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
  },
  contactText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    marginLeft: SPACING.sm,
  },
  footer: {
    alignItems: 'center',
    paddingTop: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default AboutScreen;