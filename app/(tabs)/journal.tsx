import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  PenTool,
  Search,
  Calendar,
  Filter,
  Smile,
  X,
  Check,
  Tag,
  Clock,
} from 'lucide-react-native';

interface JournalEntry {
  id: string;
  date: string;
  time: string;
  moodEmoji: string;
  moodName: string;
  title: string;
  content: string;
  tags: string[];
}

const INITIAL_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    date: 'Today, Jul 25',
    time: '09:30 AM',
    moodEmoji: '😊',
    moodName: 'Happy',
    title: 'Morning reflection & gratitude',
    content: 'Started the morning with a 15-minute meditation session and coffee. Feeling clear-headed and focused.',
    tags: ['Meditation', 'Productive'],
  },
  {
    id: '2',
    date: 'Yesterday, Jul 24',
    time: '08:15 PM',
    moodEmoji: '😁',
    moodName: 'Excited',
    title: 'Project Launch Success!',
    content: 'Completed the major milestone ahead of schedule! The team celebrated with a call.',
    tags: ['Work', 'Achievement'],
  },
  {
    id: '3',
    date: 'Jul 23, 2026',
    time: '04:45 PM',
    moodEmoji: '😔',
    moodName: 'Stressed',
    title: 'High workload afternoon',
    content: 'Felt overwhelmed by incoming tasks. Used AI breathing prompts to center myself.',
    tags: ['Work', 'Stress Relief'],
  },
];

export default function JournalScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [entries, setEntries] = useState<JournalEntry[]>(INITIAL_ENTRIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [modalVisible, setModalVisible] = useState(false);

  // New Journal Form State
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newMood, setNewMood] = useState('😊 Happy');

  const filterOptions = ['All', 'Happy 😊', 'Excited 😁', 'Stressed 😔', 'Calm 😴'];

  const handleSaveJournal = () => {
    if (!newTitle.trim()) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: 'Today, Jul 25',
      time: 'Just now',
      moodEmoji: newMood.split(' ')[1] || '😊',
      moodName: newMood.split(' ')[0] || 'Happy',
      title: newTitle,
      content: newContent,
      tags: ['Personal', 'Daily Log'],
    };
    setEntries([newEntry, ...entries]);
    setModalVisible(false);
    setNewTitle('');
    setNewContent('');
  };

  const filteredEntries = entries.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedFilter === 'All') return matchesSearch;
    return matchesSearch && item.moodName === selectedFilter.split(' ')[0];
  });

  return (
    <View style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
          Journal & History 📖
        </Text>
        <Text style={[styles.headerSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
          Express thoughts, track progress & reflect
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Large Write Today's Journal CTA Button */}
        <TouchableOpacity
          style={styles.writeCtaBtn}
          activeOpacity={0.85}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.writeCtaLeft}>
            <View style={styles.penCircle}>
              <PenTool size={22} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.writeCtaTitle}>Write Today's Journal</Text>
              <Text style={styles.writeCtaSub}>Log your emotions and daily insights</Text>
            </View>
          </View>
          <View style={styles.plusBadge}>
            <Text style={styles.plusBadgeText}>+</Text>
          </View>
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={[styles.searchWrapper, { borderColor: isDark ? colors.darkBorder : colors.border }]}>
          <Search size={18} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}
            placeholder="Search journal entries..."
            placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={16} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Calendar Strip / Mood Filter Row */}
        <View style={styles.filterRowContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            {filterOptions.map((filter, index) => {
              const isActive = selectedFilter === filter;
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: isActive
                        ? colors.primary
                        : isDark
                        ? 'rgba(30, 41, 59, 0.6)'
                        : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isActive ? colors.primary : isDark ? colors.darkBorder : colors.border,
                    },
                  ]}
                  onPress={() => setSelectedFilter(filter)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      { color: isActive ? '#FFFFFF' : isDark ? colors.darkTextSecondary : colors.textSecondary },
                    ]}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Timeline Entries List */}
        <View style={styles.timelineHeader}>
          <Calendar size={18} color={colors.primary} />
          <Text style={[styles.timelineTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
            Journal Timeline ({filteredEntries.length})
          </Text>
        </View>

        {filteredEntries.map((entry) => (
          <GlassCard key={entry.id} style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <View style={styles.entryMeta}>
                <Clock size={14} color={colors.primary} />
                <Text style={[styles.entryDateText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
                  {entry.date} • {entry.time}
                </Text>
              </View>
              <View style={styles.entryMoodPill}>
                <Text style={styles.entryMoodText}>
                  {entry.moodEmoji} {entry.moodName}
                </Text>
              </View>
            </View>

            <Text style={[styles.entryTitleText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
              {entry.title}
            </Text>
            <Text style={[styles.entryBodyText, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              {entry.content}
            </Text>

            {/* Tags Row */}
            <View style={styles.tagsRow}>
              {entry.tags.map((tag, idx) => (
                <View key={idx} style={styles.tagChip}>
                  <Tag size={12} color={colors.secondary} />
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        ))}
      </ScrollView>

      {/* New Journal Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: isDark ? colors.darkSurface : colors.surface },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalHeaderTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                Write Journal 📝
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <X size={22} color={isDark ? colors.darkTextPrimary : colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <TextInput
              style={[
                styles.modalTitleInput,
                { color: isDark ? colors.darkTextPrimary : colors.textPrimary, borderColor: isDark ? colors.darkBorder : colors.border },
              ]}
              placeholder="Title for today's reflection..."
              placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
              value={newTitle}
              onChangeText={setNewTitle}
            />

            <TextInput
              style={[
                styles.modalContentInput,
                { color: isDark ? colors.darkTextPrimary : colors.textPrimary, borderColor: isDark ? colors.darkBorder : colors.border },
              ]}
              placeholder="How are you feeling? What's on your mind today?"
              placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
              value={newContent}
              onChangeText={setNewContent}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[styles.modalSubmitBtn, { backgroundColor: colors.primary }]}
              onPress={handleSaveJournal}
              activeOpacity={0.85}
            >
              <Text style={styles.modalSubmitText}>Save Journal Entry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: 55,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
  },
  writeCtaBtn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  writeCtaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  penCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  writeCtaTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  writeCtaSub: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
  },
  plusBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusBadgeText: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 10,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  filterRowContainer: {
    marginBottom: spacing.md,
  },
  filterScroll: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: spacing.md,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  entryCard: {
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  entryDateText: {
    fontSize: 12,
    fontWeight: '600',
  },
  entryMoodPill: {
    backgroundColor: 'rgba(99, 102, 241, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  entryMoodText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary,
  },
  entryTitleText: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  entryBodyText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.secondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.xl,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalHeaderTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  modalTitleInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: spacing.md,
  },
  modalContentInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    minHeight: 120,
    marginBottom: spacing.lg,
  },
  modalSubmitBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  modalSubmitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
