import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { NeoBadge } from '../../components/common/NeoBadge';
import { Colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { progressService } from '../../services/api';
import { UserStats } from '../../types/models';
import { MainTabParamList } from '../../navigation/types';

const STUDY_TIPS = [
  { id: 1, title: 'The Feynman Technique', text: 'Explain concepts in plain, simple words as if teaching a beginner. If you get stuck, that is where your gap is.' },
  { id: 2, title: 'Active Recall', text: 'Test yourself before re-reading notes. Generating answers from memory produces 50% stronger retention.' },
  { id: 3, title: 'Spaced Repetition', text: 'Review tricky topics on day 1, 3, 7, and 14 to permanently lock them into long-term memory.' },
  { id: 4, title: 'Pomodoro Sprints', text: '25 minutes of zero-distraction focus beats 3 hours of half-focused multitasking every time.' },
];

const MOODS = [
  { id: 'focus', label: 'Deep Focus', icon: '🎯', color: Colors.mint },
  { id: 'dsa', label: 'Grinding DSA', icon: '⚡', color: Colors.butter },
  { id: 'review', label: 'Quick Review', icon: '☕', color: Colors.lavender },
  { id: 'exam', label: 'Exam Cram', icon: '🚀', color: Colors.orange },
];

const QUICK_PROMPTS = [
  { text: 'Graph BFS vs DFS', tab: 'Topics' as const, topic: 'Graph BFS and DFS' },
  { text: 'Binary Search Implementation', tab: 'Code' as const, topic: 'Binary Search' },
  { text: 'Dynamic Programming Patterns', tab: 'AITutor' as const, question: 'Top 5 Dynamic Programming patterns with intuition.' },
  { text: 'System Design Basics', tab: 'Topics' as const, topic: 'System Design Fundamentals' },
];

export const DashboardScreen: React.FC = () => {
  const { user } = useAuth();
  const navigation = useNavigation<BottomTabNavigationProp<MainTabParamList>>();

  const [stats, setStats] = useState<UserStats>({
    totalTopics: 0,
    totalQuestions: 0,
    avgScore: 0,
    streak: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMood, setSelectedMood] = useState('focus');
  const [tipIndex, setTipIndex] = useState(0);

  // Pomodoro Timer
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Daily Quests
  const [quests, setQuests] = useState([
    { id: 'quiz', text: 'Conquer 1 AI Quiz challenge', completed: false, xp: 25 },
    { id: 'tutor', text: 'Ask AI Tutor a question', completed: false, xp: 25 },
    { id: 'timer', text: 'Complete a focus session', completed: false, xp: 25 },
  ]);

  const loadStats = async () => {
    try {
      const data = await progressService.getStats(user?.id || 1);
      setStats(data);
    } catch {
      // Keep existing stats
    }
  };

  useEffect(() => {
    loadStats();
  }, [user]);

  // Pomodoro Countdown effect
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(s => s - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      toggleQuest('timer');
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const toggleQuest = (id: string) => {
    setQuests(prev =>
      prev.map(q => (q.id === id ? { ...q, completed: !q.completed } : q))
    );
  };

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;
    navigation.navigate('AITutor', { initialQuestion: searchQuery.trim() });
    setSearchQuery('');
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scroll}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header Greeting */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>HELLO, {(user?.name || 'STUDENT').toUpperCase()} 👋</Text>
          <Text style={styles.subGreeting}>Ready to conquer your study goals today?</Text>
        </View>
      </View>

      {/* Mood Chips */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.moodRow}>
        {MOODS.map(m => (
          <TouchableOpacity
            key={m.id}
            activeOpacity={0.8}
            onPress={() => setSelectedMood(m.id)}
            style={[
              styles.moodChip,
              { backgroundColor: selectedMood === m.id ? m.color : Colors.white },
              selectedMood === m.id && styles.moodChipActive,
            ]}
          >
            <Text style={styles.moodText}>{m.icon} {m.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Search Bar */}
      <NeoCard bg={Colors.white} style={styles.searchCard}>
        <Text style={styles.sectionLabel}>AI Search & Tutor Query</Text>
        <NeoInput
          placeholder="Ask anything: DSA, Java, System Design..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <NeoButton action onPress={handleSearchSubmit} style={styles.searchBtn}>
          Ask AI Tutor →
        </NeoButton>
      </NeoCard>

      {/* 2x2 Metric Stat Cards */}
      <View style={styles.statsGrid}>
        <NeoCard bg={Colors.lavender} style={styles.statCard}>
          <Text style={styles.statLabel}>TOPICS STUDIED</Text>
          <Text style={styles.statVal}>{stats.totalTopics}</Text>
        </NeoCard>
        <NeoCard bg={Colors.butter} style={styles.statCard}>
          <Text style={styles.statLabel}>STUDY STREAK</Text>
          <Text style={styles.statVal}>{stats.streak} 🔥</Text>
        </NeoCard>
        <NeoCard bg={Colors.orange} style={styles.statCard}>
          <Text style={styles.statLabel}>QUIZ AVERAGE</Text>
          <Text style={styles.statVal}>{stats.avgScore}%</Text>
        </NeoCard>
        <NeoCard bg={Colors.mint} style={styles.statCard}>
          <Text style={styles.statLabel}>QUESTIONS</Text>
          <Text style={styles.statVal}>{stats.totalQuestions}</Text>
        </NeoCard>
      </View>

      {/* Pomodoro Focus Timer */}
      <NeoCard bg={Colors.white} style={styles.timerCard}>
        <Text style={styles.sectionTitle}>⏱️ FOCUS SPRINT TIMER</Text>
        <Text style={styles.timerDisplay}>{formatTime(timerSeconds)}</Text>
        <View style={styles.timerControls}>
          <NeoButton
            action
            onPress={() => setTimerRunning(!timerRunning)}
            style={styles.timerBtn}
          >
            {timerRunning ? 'PAUSE' : 'START SPRINT'}
          </NeoButton>
          <NeoButton
            color={Colors.grayLight}
            onPress={() => { setTimerRunning(false); setTimerSeconds(25 * 60); }}
            style={styles.timerBtn}
          >
            RESET
          </NeoButton>
        </View>
      </NeoCard>

      {/* Daily Quests */}
      <NeoCard bg={Colors.butter} style={styles.questCard}>
        <Text style={styles.sectionTitle}>🎯 DAILY QUESTS</Text>
        {quests.map(q => (
          <TouchableOpacity
            key={q.id}
            activeOpacity={0.8}
            onPress={() => toggleQuest(q.id)}
            style={styles.questItem}
          >
            <Text style={styles.questCheckbox}>{q.completed ? '✅' : '⬜'}</Text>
            <Text style={[styles.questText, q.completed && styles.questDone]}>
              {q.text}
            </Text>
            <NeoBadge label={`+${q.xp} XP`} bg={Colors.mint} />
          </TouchableOpacity>
        ))}
      </NeoCard>

      {/* Study Tips Cycler */}
      <NeoCard bg={Colors.lavender} style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Text style={styles.sectionTitle}>💡 STUDY TECHNIQUE</Text>
          <TouchableOpacity
            onPress={() => setTipIndex((tipIndex + 1) % STUDY_TIPS.length)}
          >
            <Text style={styles.nextTip}>NEXT TIP ↻</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.tipTitle}>{STUDY_TIPS[tipIndex].title}</Text>
        <Text style={styles.tipBody}>{STUDY_TIPS[tipIndex].text}</Text>
      </NeoCard>

      {/* Quick Prompts */}
      <View style={styles.quickPromptsBox}>
        <Text style={styles.sectionLabel}>⚡ QUICK JUMP PROMPTS</Text>
        <View style={styles.promptWrap}>
          {QUICK_PROMPTS.map((p, idx) => (
            <NeoBadge
              key={idx}
              label={p.text}
              bg={Colors.white}
              onPress={() => {
                if (p.tab === 'Topics') navigation.navigate('Topics', { initialTopic: p.topic });
                else if (p.tab === 'Code') navigation.navigate('Code');
                else navigation.navigate('AITutor', { initialQuestion: p.question });
              }}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 16,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  subGreeting: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.grayDark,
    marginTop: 2,
  },
  moodRow: {
    marginBottom: 16,
  },
  moodChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
    marginRight: 8,
  },
  moodChipActive: {
    elevation: 3,
  },
  moodText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  searchCard: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.grayDark,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  searchBtn: {
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    padding: 14,
  },
  statLabel: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  statVal: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.text,
    marginTop: 4,
  },
  timerCard: {
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: '900',
    fontSize: 14,
    color: Colors.text,
    letterSpacing: 0.5,
  },
  timerDisplay: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.text,
    marginVertical: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  timerControls: {
    flexDirection: 'row',
    gap: 12,
  },
  timerBtn: {
    minWidth: 120,
  },
  questCard: {
    marginBottom: 16,
  },
  questItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  questCheckbox: {
    fontSize: 18,
    marginRight: 8,
  },
  questText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  questDone: {
    textDecorationLine: 'line-through',
    color: Colors.grayMedium,
  },
  tipCard: {
    marginBottom: 16,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextTip: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.text,
    marginTop: 8,
  },
  tipBody: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 4,
    lineHeight: 18,
  },
  quickPromptsBox: {
    marginTop: 4,
  },
  promptWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
  },
});

