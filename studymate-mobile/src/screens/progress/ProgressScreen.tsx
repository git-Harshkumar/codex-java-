import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { Colors } from '../../theme';
import { progressService } from '../../services/api';
import { Progress, UserStats } from '../../types/models';
import { useAuth } from '../../context/AuthContext';

export const ProgressScreen: React.FC = () => {
  const { user } = useAuth();
  const [progressList, setProgressList] = useState<Progress[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalTopics: 0,
    totalQuestions: 0,
    avgScore: 0,
    streak: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [prog, st] = await Promise.all([
        progressService.getProgress(user?.id || 1),
        progressService.getStats(user?.id || 1),
      ]);
      setProgressList(prog);
      setStats(st);
    } catch {
      // Fallback
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const strongTopics = progressList.filter(p => p.masteryPct >= 70);
  const weakTopics = progressList.filter(p => p.masteryPct < 70);
  const recommended = weakTopics.length > 0 ? weakTopics[weakTopics.length - 1] : null;

  const renderProgressBar = (label: string, pct: number) => (
    <View key={label} style={styles.barRow}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            {
              width: `${Math.min(100, Math.max(0, pct))}%`,
              backgroundColor: pct >= 70 ? Colors.mint : Colors.orange,
            },
          ]}
        />
      </View>
      <Text style={styles.barPct}>{pct}%</Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scroll}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.title}>YOUR PROGRESS 📈</Text>

      {/* Stats Summary Cards */}
      <View style={styles.statsGrid}>
        <NeoCard bg={Colors.lavender} style={styles.statCard}>
          <Text style={styles.statLabel}>TOPICS STUDIED</Text>
          <Text style={styles.statVal}>{stats.totalTopics || progressList.length}</Text>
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

      {/* AI Recommendation */}
      {recommended ? (
        <NeoCard bg={Colors.butter} style={styles.recCard}>
          <Text style={styles.recLabel}>AI RECOMMENDED NEXT TOPIC 🎯</Text>
          <Text style={styles.recTopic}>{recommended.topicName}</Text>
          <Text style={styles.recSub}>
            Current mastery is {recommended.masteryPct}%. Take an AI quiz to strengthen your knowledge!
          </Text>
        </NeoCard>
      ) : null}

      {/* Strong Topics */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>STRONG TOPICS 💪 (≥ 70%)</Text>
        <NeoCard bg={Colors.white} style={styles.listCard}>
          {strongTopics.length > 0 ? (
            strongTopics.map(p => renderProgressBar(p.topicName, p.masteryPct))
          ) : (
            <Text style={styles.emptyText}>No strong topics yet — keep quizzing!</Text>
          )}
        </NeoCard>
      </View>

      {/* Needs Practice */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NEEDS PRACTICE ⚠️ (&lt; 70%)</Text>
        <NeoCard bg={Colors.white} style={styles.listCard}>
          {weakTopics.length > 0 ? (
            weakTopics.map(p => renderProgressBar(p.topicName, p.masteryPct))
          ) : (
            <Text style={styles.emptyText}>All practiced topics are above 70%! Great job 🎉</Text>
          )}
        </NeoCard>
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
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 12,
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
  recCard: {
    marginBottom: 16,
    padding: 16,
  },
  recLabel: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  recTopic: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.text,
    marginVertical: 4,
  },
  recSub: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 6,
  },
  listCard: {
    padding: 16,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  barLabel: {
    width: 110,
    fontSize: 12,
    fontWeight: '800',
    color: Colors.text,
  },
  barTrack: {
    flex: 1,
    height: 16,
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.text,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  barFill: {
    height: '100%',
  },
  barPct: {
    width: 36,
    textAlign: 'right',
    fontSize: 12,
    fontWeight: '900',
    color: Colors.text,
  },
  emptyText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.grayDark,
    textAlign: 'center',
    paddingVertical: 8,
  },
});

