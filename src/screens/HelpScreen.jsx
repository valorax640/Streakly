import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

const HelpScreen = () => {
  const FAQItem = ({ question, answer, icon }) => {
    const [expanded, setExpanded] = React.useState(false);

    return (
      <View style={styles.faqItem}>
        <TouchableOpacity
          style={styles.faqQuestion}
          onPress={() => setExpanded(!expanded)}
        >
          <View style={styles.faqQuestionLeft}>
            <Icon name={icon} size={24} color={COLORS.primary} />
            <Text style={styles.faqQuestionText}>{question}</Text>
          </View>
          <Icon
            name={expanded ? 'expand-less' : 'expand-more'}
            size={24}
            color={COLORS.lightGray}
          />
        </TouchableOpacity>

        {expanded && (
          <View style={styles.faqAnswer}>
            <Text style={styles.faqAnswerText}>{answer}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Help & FAQ</Text>
        <Text style={styles.subtitle}>Find answers to common questions</Text>

        <FAQItem
          icon="add-circle"
          question="How do I create a new habit?"
          answer="Tap the '+' button on the home screen, enter your habit name, choose an icon, and tap 'Create Habit'. Your new habit will appear on your dashboard."
        />

        <FAQItem
          icon="check-circle"
          question="How do I mark a habit as completed?"
          answer="Simply tap on the habit card on your home screen. The card will show a checkmark and your streak will increase by 1."
        />

        <FAQItem
          icon="local-fire-department"
          question="What are streaks and how do they work?"
          answer="Streaks represent consecutive days you've completed a habit. They reset to 0 if you miss a day, encouraging daily consistency."
        />

        <FAQItem
          icon="analytics"
          question="Where can I see my progress statistics?"
          answer="Go to the 'Progress' tab to view detailed analytics including completion rates, streak information, and habit performance charts."
        />

        <FAQItem
          icon="edit"
          question="Can I edit or delete habits?"
          answer="Yes! Tap on any habit card to open the habit details screen where you can edit the name, change the icon, or delete the habit."
        />

        <FAQItem
          icon="notifications"
          question="How do I set up reminders?"
          answer="Go to Settings > Notifications to enable daily reminders. You can customize reminder times and choose which habits to include."
        />

        <FAQItem
          icon="cloud-sync"
          question="Can I backup my data?"
          answer="Yes! Go to Settings > Data > Export Data to save your habits and progress. You can also enable automatic cloud sync in the backup settings."
        />

        <FAQItem
          icon="refresh"
          question="What happens if I miss a day?"
          answer="Missing a day will reset your streak to 0, but don't worry! You can start building your streak again immediately."
        />

        <FAQItem
          icon="schedule"
          question="Can I track habits for specific days only?"
          answer="Currently, Streakly is designed for daily habits. Weekly or custom schedules may be added in future updates."
        />

        <FAQItem
          icon="help-outline"
          question="I found a bug or have a suggestion"
          answer="We'd love to hear from you! Send us an email at support@streakly.app or use the feedback option in Settings."
        />

        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Still need help?</Text>
          <Text style={styles.contactText}>
            If you couldn't find the answer to your question, feel free to reach out to our support team.
          </Text>

          <TouchableOpacity style={styles.contactButton}>
            <Icon name="email" size={20} color={COLORS.white} />
            <Text style={styles.contactButtonText}>Contact Support</Text>
          </TouchableOpacity>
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
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  faqItem: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  faqQuestionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  faqQuestionText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: SPACING.md,
    flex: 1,
  },
  faqAnswer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  faqAnswerText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    lineHeight: 20,
    paddingTop: SPACING.md,
  },
  contactSection: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    alignItems: 'center',
    marginTop: SPACING.xl,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  contactText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: SPACING.lg,
  },
  contactButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  contactButtonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.white,
    marginLeft: SPACING.sm,
  },
});

export default HelpScreen;
