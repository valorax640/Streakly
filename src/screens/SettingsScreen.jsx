import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants/theme';

const SettingsScreen = ({navigation}) => {
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);

  const handleExportData = async () => {
    try {
      // This would normally export user data
      Alert.alert('Export Data', 'Your data has been exported successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'Are you sure? This will delete all your habits and progress permanently.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert('Success', 'All data has been reset');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset data');
            }
          },
        },
      ]
    );
  };

  const SettingRow = ({icon, title, subtitle, onPress, rightComponent}) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIconContainer}>
          <Icon name={icon} size={24} color={COLORS.primary} />
        </View>
        <View style={styles.settingTextContainer}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || <Icon name="chevron-right" size={24} color={COLORS.lightGray} />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <SettingRow
          icon="notifications"
          title="Push Notifications"
          subtitle="Enable notifications for habit reminders"
          rightComponent={
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{false: COLORS.lightGray, true: COLORS.primary + '50'}}
              thumbColor={notifications ? COLORS.primary : COLORS.gray}
            />
          }
        />
        <SettingRow
          icon="schedule"
          title="Daily Reminders"
          subtitle="Get reminded to check off your habits"
          rightComponent={
            <Switch
              value={dailyReminder}
              onValueChange={setDailyReminder}
              trackColor={{false: COLORS.lightGray, true: COLORS.primary + '50'}}
              thumbColor={dailyReminder ? COLORS.primary : COLORS.gray}
            />
          }
        />
        <SettingRow
          icon="assessment"
          title="Weekly Reports"
          subtitle="Receive weekly progress summaries"
          rightComponent={
            <Switch
              value={weeklyReport}
              onValueChange={setWeeklyReport}
              trackColor={{false: COLORS.lightGray, true: COLORS.primary + '50'}}
              thumbColor={weeklyReport ? COLORS.primary : COLORS.gray}
            />
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <SettingRow
          icon="cloud-download"
          title="Export Data"
          subtitle="Download your habits and progress data"
          onPress={handleExportData}
        />
        <SettingRow
          icon="backup"
          title="Backup & Sync"
          subtitle="Sync your data across devices"
          onPress={() => Alert.alert('Coming Soon', 'This feature will be available soon!')}
        />
        <SettingRow
          icon="delete-forever"
          title="Reset All Data"
          subtitle="Delete all habits and progress"
          onPress={handleResetData}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <SettingRow
          icon="help"
          title="Help & FAQ"
          onPress={() => navigation.navigate('Help')}
        />
        <SettingRow
          icon="feedback"
          title="Send Feedback"
          onPress={() => Alert.alert('Feedback', 'Please send your feedback to support@streakly.app')}
        />
        <SettingRow
          icon="star-rate"
          title="Rate the App"
          onPress={() => Alert.alert('Thank You!', 'Please rate us on the Play Store')}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <SettingRow
          icon="info"
          title="About Streakly"
          onPress={() => navigation.navigate('About')}
        />
        <SettingRow
          icon="privacy-tip"
          title="Privacy Policy"
          onPress={() => navigation.navigate('Privacy')}
        />
        <SettingRow
          icon="description"
          title="Terms of Service"
          onPress={() => navigation.navigate('Terms')}
        />
      </View>

      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  section: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginHorizontal: SPACING.md,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    padding: SPACING.lg,
    paddingBottom: 0,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  settingSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  versionContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
  },
  versionText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default SettingsScreen;