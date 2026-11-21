import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Clipboard,
  Alert,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { aiService } from '../../services/api';

const LANGUAGES = ['Java', 'Python', 'JavaScript', 'C++', 'SQL', 'TypeScript'];
const MODES = [
  { key: 'explain', label: 'Explain Code', color: Colors.mint },
  { key: 'bugs', label: 'Find Bugs', color: Colors.error },
  { key: 'optimize', label: 'Optimize', color: Colors.butter },
  { key: 'hints', label: 'Hint Mode', color: Colors.lavender },
];

export const CodeScreen: React.FC = () => {
  const [code, setCode] = useState(
    `public class BinarySearch {\n    public static int search(int[] arr, int target) {\n        int left = 0, right = arr.length - 1;\n        while (left <= right) {\n            int mid = left + (right - left) / 2;\n            if (arr[mid] == target) return mid;\n            if (arr[mid] < target) left = mid + 1;\n            else right = mid - 1;\n        }\n        return -1;\n    }\n}`
  );
  const [selectedLang, setSelectedLang] = useState('Java');
  const [selectedMode, setSelectedMode] = useState('explain');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const analyzeCode = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    setAnalysis('');

    try {
      let promptPrefix = '';
      if (selectedMode === 'bugs') {
        promptPrefix = 'Analyze this code for bugs, off-by-one errors, and edge cases. ';
      } else if (selectedMode === 'optimize') {
        promptPrefix = 'Provide time and space optimizations for this code snippet. ';
      } else if (selectedMode === 'hints') {
        promptPrefix = 'Guide me with pedagogical hints without giving away the direct solution. ';
      }

      const res = promptPrefix
        ? await aiService.rawPrompt(`${promptPrefix}\nLanguage: ${selectedLang}\n\n${code}`)
        : await aiService.explainCode(code, selectedLang);

      setAnalysis(res);
    } catch {
      Alert.alert('Error', 'Unable to complete code analysis with backend.');
    } finally {
      setLoading(false);
    }
  };

  const copyAnalysis = () => {
    Clipboard.setString(analysis);
    Alert.alert('Copied', 'Analysis copied to clipboard.');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>CODE EXPLAINER & TRACER 💻</Text>

      {/* Editor Card */}
      <NeoCard bg={Colors.white} style={styles.card}>
        {/* Language selector */}
        <Text style={styles.sectionLabel}>PROGRAMMING LANGUAGE</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {LANGUAGES.map(lang => (
            <TouchableOpacity
              key={lang}
              onPress={() => setSelectedLang(lang)}
              style={[
                styles.langChip,
                selectedLang === lang && styles.langChipActive,
              ]}
            >
              <Text style={styles.chipText}>{lang}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Code Input */}
        <NeoInput
          label="Code Snippet"
          multiline
          numberOfLines={8}
          value={code}
          onChangeText={setCode}
          inputStyle={styles.codeInput}
        />

        {/* Mode Selector */}
        <Text style={styles.sectionLabel}>ANALYSIS MODE</Text>
        <View style={styles.modeRow}>
          {MODES.map(m => (
            <TouchableOpacity
              key={m.key}
              onPress={() => setSelectedMode(m.key)}
              style={[
                styles.modeChip,
                { backgroundColor: selectedMode === m.key ? m.color : Colors.grayLight },
                selectedMode === m.key && styles.modeChipActive,
              ]}
            >
              <Text style={styles.modeText}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <NeoButton
          action
          loading={loading}
          onPress={analyzeCode}
          style={styles.actionBtn}
        >
          ANALYZE CODE ⚡
        </NeoButton>
      </NeoCard>

      {/* Results View */}
      {analysis ? (
        <NeoCard bg={Colors.lavender} style={styles.analysisCard}>
          <View style={styles.analysisHeader}>
            <Text style={styles.analysisTitle}>CHUNK BREAKDOWN & TRACE</Text>
            <TouchableOpacity onPress={copyAnalysis}>
              <Text style={styles.copyText}>📋 COPY</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.analysisBody}>{analysis}</Text>
        </NeoCard>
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
  card: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.grayDark,
    marginBottom: 6,
  },
  chipRow: {
    marginBottom: 12,
  },
  langChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
    backgroundColor: Colors.grayLight,
    marginRight: 6,
  },
  langChipActive: {
    backgroundColor: Colors.butter,
    elevation: 2,
  },
  chipText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  codeInput: {
    fontFamily: 'monospace',
    fontSize: 13,
    backgroundColor: '#FAF6EC',
  },
  modeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  modeChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
  },
  modeChipActive: {
    elevation: 2,
  },
  modeText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  actionBtn: {
    marginTop: 4,
  },
  analysisCard: {
    padding: 16,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(26,26,26,0.2)',
    paddingBottom: 6,
  },
  analysisTitle: {
    fontWeight: '900',
    fontSize: 14,
    color: Colors.text,
  },
  copyText: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  analysisBody: {
    fontSize: 13,
    lineHeight: 19,
    color: Colors.text,
    fontWeight: '600',
  },
});

