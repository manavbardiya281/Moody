import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlassCard } from '@/components/ui/glass-card';
import {
  Bot,
  Send,
  Mic,
  Image as ImageIcon,
  Sparkles,
  RefreshCw,
  Zap,
} from 'lucide-react-native';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

const PRESET_SUGGESTIONS = [
  "I'm feeling anxious 😰",
  'Help me relax 🧘‍♂️',
  "Analyse today's journal 📊",
  'Suggest activities 🎨',
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'ai',
    text: "Hello Manav! I'm your MoodSync AI assistant. How are you feeling today? You can share what's on your mind or choose a suggestion below.",
    timestamp: '09:41 AM',
  },
];

export default function AIAssistantScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSendMessage = (textToSend?: string) => {
    const content = textToSend || inputText;
    if (!content.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');

    // Simulated AI Response after short delay
    setTimeout(() => {
      let responseText = "I understand how you feel. Let's take a deep breath together. Remember that emotions are temporary and valid.";
      if (content.toLowerCase().includes('anxious')) {
        responseText = "I hear you. When anxiety hits, try the 4-7-8 breathing technique: Inhale for 4s, hold for 7s, exhale for 8s. Would you like me to guide you through it?";
      } else if (content.toLowerCase().includes('relax')) {
        responseText = "Here is a 3-step relaxation routine:\n1. Dim room lighting\n2. Unclench your jaw & drop your shoulders\n3. Listen to ambient ocean waves audio for 5 minutes.";
      } else if (content.toLowerCase().includes('journal')) {
        responseText = "Based on your latest journal entries, you've shown great resilience! Your mood streak is up by 15% this week.";
      } else if (content.toLowerCase().includes('activit')) {
        responseText = "Here are 3 quick activities tailored for your current energy level:\n• 10-minute sunshine walk\n• Listen to soothing acoustic playlist\n• Sip warm herbal tea.";
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 800);
  };

  const handleMicPress = () => {
    setIsRecording(!isRecording);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: isDark ? colors.darkBackground : colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <View style={styles.botAvatar}>
            <Bot size={22} color="#FFFFFF" />
          </View>
          <View>
            <View style={styles.aiBadgeRow}>
              <Text style={[styles.headerTitle, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                AI Companion
              </Text>
              <View style={styles.onlineBadge}>
                <View style={styles.greenDot} />
                <Text style={styles.onlineText}>Active</Text>
              </View>
            </View>
            <Text style={[styles.headerSub, { color: isDark ? colors.darkTextSecondary : colors.textSecondary }]}>
              Empathetic AI trained on cognitive wellness
            </Text>
          </View>
        </View>
      </View>

      {/* Preset Suggestions Chips */}
      <View style={styles.suggestionsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsScroll}>
          {PRESET_SUGGESTIONS.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.chip,
                {
                  backgroundColor: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
                  borderColor: isDark ? colors.darkBorder : colors.border,
                },
              ]}
              onPress={() => handleSendMessage(suggestion)}
              activeOpacity={0.7}
            >
              <Sparkles size={14} color={colors.primary} />
              <Text style={[styles.chipText, { color: isDark ? colors.darkTextPrimary : colors.textPrimary }]}>
                {suggestion}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Messages Scroll Area */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.messagesScroll}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => {
          const isAI = msg.sender === 'ai';
          return (
            <View
              key={msg.id}
              style={[
                styles.msgWrapper,
                isAI ? styles.aiWrapper : styles.userWrapper,
              ]}
            >
              {isAI && (
                <View style={styles.msgAvatar}>
                  <Bot size={16} color="#FFFFFF" />
                </View>
              )}

              <View
                style={[
                  styles.msgBubble,
                  isAI
                    ? [
                        styles.aiBubble,
                        {
                          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.85)' : '#FFFFFF',
                          borderColor: isDark ? colors.darkBorder : colors.border,
                        },
                      ]
                    : [styles.userBubble, { backgroundColor: colors.primary }],
                ]}
              >
                <Text
                  style={[
                    styles.msgText,
                    { color: isAI ? (isDark ? colors.darkTextPrimary : colors.textPrimary) : '#FFFFFF' },
                  ]}
                >
                  {msg.text}
                </Text>
                <Text
                  style={[
                    styles.msgTime,
                    { color: isAI ? (isDark ? colors.darkTextTertiary : colors.textTertiary) : 'rgba(255, 255, 255, 0.75)' },
                  ]}
                >
                  {msg.timestamp}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Voice Recording Indicator */}
      {isRecording && (
        <View style={styles.recordingBanner}>
          <Zap size={18} color={colors.danger} />
          <Text style={styles.recordingText}>Listening... Speak clearly to MoodSync AI</Text>
        </View>
      )}

      {/* Input Toolbar Bar */}
      <View
        style={[
          styles.inputToolbar,
          {
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            borderTopColor: isDark ? colors.darkBorder : colors.border,
          },
        ]}
      >
        <TouchableOpacity style={styles.toolIconBtn} activeOpacity={0.7}>
          <ImageIcon size={22} color={isDark ? colors.darkTextTertiary : colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toolIconBtn, isRecording && styles.activeMicBtn]}
          activeOpacity={0.7}
          onPress={handleMicPress}
        >
          <Mic size={22} color={isRecording ? colors.danger : isDark ? colors.darkTextTertiary : colors.textTertiary} />
        </TouchableOpacity>

        <TextInput
          style={[
            styles.chatTextInput,
            {
              color: isDark ? colors.darkTextPrimary : colors.textPrimary,
              backgroundColor: isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(241, 245, 249, 0.8)',
            },
          ]}
          placeholder="Ask AI anything..."
          placeholderTextColor={isDark ? colors.darkTextTertiary : colors.textPlaceholder}
          value={inputText}
          onChangeText={setInputText}
          multiline
        />

        <TouchableOpacity
          style={[styles.sendBtn, { backgroundColor: colors.primary }]}
          onPress={() => handleSendMessage()}
          activeOpacity={0.85}
        >
          <Send size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  botAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  aiBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  onlineText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.success,
  },
  headerSub: {
    fontSize: 12,
  },
  suggestionsContainer: {
    paddingVertical: 10,
  },
  suggestionsScroll: {
    paddingHorizontal: spacing.lg,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  messagesScroll: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  msgWrapper: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    maxWidth: '82%',
  },
  aiWrapper: {
    alignSelf: 'flex-start',
    gap: 8,
  },
  userWrapper: {
    alignSelf: 'flex-end',
  },
  msgAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  msgBubble: {
    borderRadius: 18,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  aiBubble: {
    borderWidth: 1,
    borderTopLeftRadius: 4,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  msgText: {
    fontSize: 14,
    lineHeight: 20,
  },
  msgTime: {
    fontSize: 10,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  recordingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingVertical: 8,
  },
  recordingText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: '700',
  },
  inputToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 10,
  },
  toolIconBtn: {
    padding: 6,
  },
  activeMicBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderRadius: 20,
  },
  chatTextInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 14,
    maxHeight: 90,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
