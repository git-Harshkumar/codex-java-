import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Clipboard,
  Alert,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { aiService } from '../../services/api';
import { MainTabParamList } from '../../navigation/types';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const TopicsScreen: React.FC = () => {
  const route = useRoute<RouteProp<MainTabParamList, 'Topics'>>();
  const [topic, setTopic] = useState('Binary Search Trees');
  const [level, setLevel] = useState('Intermediate');
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (route.params?.initialTopic) {
      setTopic(route.params.initialTopic);
      fetchExplanation(route.params.initialTopic, level);
    }
  }, [route.params?.initialTopic]);

  const fetchExplanation = async (t = topic, l = level) => {
    if (!t.trim() || loading) return;
    setLoading(true);
    setExplanation('');
    try {
      const data = await aiService.explainTopic(t.trim(), l);
      setExplanation(data);
    } catch {
      Alert.alert('Error', 'Failed to fetch topic explanation from backend.');
    } finally {
      setLoading(false);
    }
  };

  const copyContent = () => {
    Clipboard.setString(explanation);
    Alert.alert('Copied', 'Explanation copied to clipboard.');
  };

  // Render markdown sections or fallback text blocks
  const renderSections = () => {
    if (!explanation) return null;

    const sections = explanation.split(/(?=📌|💡|🔑|📦|💻|⚡|⚠️)/g).filter(s => s.trim());
    if (sections.length <= 1) {
      return (
        <NeoCard bg={Colors.white} style={styles.contentCard}>
          <Text style={styles.bodyText}>{explanation}</Text>
        </NeoCard>
      );
    }

    return sections.map((sec, idx) => {
      let bg = Colors.white;
      if (sec.startsWith('📌')) bg = Colors.lavender;
      else if (sec.startsWith('💡')) bg = Colors.butter;
      else if (sec.startsWith('🔑')) bg = Colors.mint;
      else if (sec.startsWith('📦')) bg = Colors.orange;
      else if (sec.startsWith('⚡')) bg = Colors.lavender;
      else if (sec.startsWith('⚠️')) bg = Colors.error;

      const lines = sec.trim().split('\n');
      const header = lines[0];
      const body = lines.slice(1).join('\n');

      return (
        <NeoCard key={idx} bg={bg} style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>{header}</Text>
          {body ? <Text style={styles.bodyText}>{body}</Text> : null}
        </NeoCard>
      );
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>TOPIC EXPLAINER 📚</Text>

      {/* Input Box */}
      <NeoCard bg={Colors.white} style={styles.controlCard}>
        <NeoInput
          label="Concept or Topic"
          placeholder="e.g. Dynamic Programming, Red-Black Trees..."
          value={topic}
          onChangeText={setTopic}
        />

        <Text style={styles.levelLabel}>SELECT DIFFICULTY LEVEL</Text>
        <View style={styles.levelRow}>
          {LEVELS.map(lvl => (
            <TouchableOpacity
              key={lvl}
              activeOpacity={0.8}
              onPress={() => setLevel(lvl)}
              style={[
                styles.levelChip,
                level === lvl && styles.levelChipActive,
              ]}
            >
              <Text style={styles.levelText}>{lvl}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <NeoButton
          action
          loading={loading}
          onPress={() => fetchExplanation()}
          style={styles.explainBtn}
        >
          GENERATE EXPLANATION
        </NeoButton>
      </NeoCard>

      {/* Explanation Results */}
      {explanation ? (
        <View style={styles.resultContainer}>
          <View style={styles.resultHeader}>
            <Text style={styles.resultTitle}>BREAKDOWN: {topic.toUpperCase()}</Text>
            <TouchableOpacity onPress={copyContent}>
              <Text style={styles.copyText}>📋 COPY ALL</Text>
            </TouchableOpacity>
          </View>
          {renderSections()}
        </View>
      ) : null}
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
  controlCard: {
    marginBottom: 16,
  },
  levelLabel: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.grayDark,
    marginTop: 10,
    marginBottom: 6,
  },
  levelRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  levelChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
    backgroundColor: Colors.grayLight,
    alignItems: 'center',
  },
  levelChipActive: {
    backgroundColor: Colors.mint,
    elevation: 2,
  },
  levelText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  explainBtn: {
    marginTop: 6,
  },
  resultContainer: {
    marginTop: 8,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultTitle: {
    fontWeight: '900',
    fontSize: 14,
    color: Colors.text,
  },
  copyText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  sectionCard: {
    marginBottom: 12,
  },
  contentCard: {
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 6,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.text,
    fontWeight: '600',
  },
});

