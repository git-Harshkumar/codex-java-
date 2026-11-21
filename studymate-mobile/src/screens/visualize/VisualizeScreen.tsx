import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import Svg, { Rect, Text as SvgText, Line, G } from 'react-native-svg';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { aiService, noteService } from '../../services/api';
import { DiagramData } from '../../types/models';
import { useAuth } from '../../context/AuthContext';

export const VisualizeScreen: React.FC = () => {
  const { user } = useAuth();
  const [topic, setTopic] = useState('TCP 3-Way Handshake');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [diagram, setDiagram] = useState<DiagramData | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const generateDiagram = async () => {
    if (!topic.trim() || loading) return;
    setLoading(true);
    setDiagram(null);
    setCurrentStep(0);

    try {
      const data = await aiService.generateDiagram(topic.trim());
      setDiagram(data);
    } catch {
      Alert.alert('Error', 'Failed to generate visualizer diagram.');
    } finally {
      setLoading(false);
    }
  };

  const saveAsNote = async () => {
    if (!diagram) return;
    setSaving(true);
    try {
      await noteService.createNote({
        userId: user?.id || 1,
        title: `Diagram: ${diagram.meta?.title || topic}`,
        topic: diagram.meta?.category || topic,
        content: JSON.stringify({ __type: 'visualizer_diagram', ...diagram }),
        tags: 'diagram,visualizer,ai',
      });
      Alert.alert('Saved', 'Diagram saved to your study notes!');
    } catch {
      Alert.alert('Error', 'Could not save diagram as note.');
    } finally {
      setSaving(false);
    }
  };

  const steps = diagram?.meta?.steps || [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>AI VISUALIZER 👁️</Text>

      <NeoCard bg={Colors.white} style={styles.inputCard}>
        <NeoInput
          label="Visual Concept"
          placeholder="e.g. Binary Tree Insertion, OS Deadlock, DNS Lookup..."
          value={topic}
          onChangeText={setTopic}
        />
        <NeoButton
          action
          loading={loading}
          onPress={generateDiagram}
          style={styles.genBtn}
        >
          GENERATE DIAGRAM 🎨
        </NeoButton>
      </NeoCard>

      {/* SVG Diagram Canvas */}
      {diagram ? (
        <View style={styles.diagramWrapper}>
          <NeoCard bg={Colors.white} style={styles.canvasCard}>
            <View style={styles.canvasHeader}>
              <Text style={styles.canvasTitle}>{diagram.meta?.title || topic}</Text>
              <NeoButton
                color={Colors.mint}
                loading={saving}
                onPress={saveAsNote}
                style={styles.saveBtn}
                textStyle={{ fontSize: 10 }}
              >
                💾 SAVE NOTE
              </NeoButton>
            </View>

            {/* Render Nodes and Edges on native SVG */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Svg width={360} height={240}>
                {/* Edges */}
                {diagram.edges?.map((edge, idx) => {
                  const fromNode = diagram.nodes.find(n => n.id === edge.from);
                  const toNode = diagram.nodes.find(n => n.id === edge.to);
                  const x1 = (fromNode?.x || (idx * 90 + 50));
                  const y1 = (fromNode?.y || 60);
                  const x2 = (toNode?.x || ((idx + 1) * 90 + 50));
                  const y2 = (toNode?.y || 160);

                  return (
                    <G key={`edge-${idx}`}>
                      <Line
                        x1={x1 + 30}
                        y1={y1 + 20}
                        x2={x2 + 30}
                        y2={y2 + 20}
                        stroke={Colors.text}
                        strokeWidth="2.5"
                      />
                      {edge.label ? (
                        <SvgText
                          x={(x1 + x2) / 2 + 10}
                          y={(y1 + y2) / 2}
                          fontSize="10"
                          fontWeight="bold"
                          fill={Colors.grayDark}
                        >
                          {edge.label}
                        </SvgText>
                      ) : null}
                    </G>
                  );
                })}

                {/* Nodes */}
                {diagram.nodes.map((node, idx) => {
                  const nx = node.x || (idx % 3) * 110 + 20;
                  const ny = node.y || Math.floor(idx / 3) * 90 + 40;
                  const isCurrent = steps[currentStep]?.label?.includes(node.label);

                  return (
                    <G key={`node-${node.id || idx}`}>
                      <Rect
                        x={nx}
                        y={ny}
                        width="90"
                        height="44"
                        rx="12"
                        fill={isCurrent ? Colors.mint : Colors.butter}
                        stroke={Colors.text}
                        strokeWidth="2.5"
                      />
                      <SvgText
                        x={nx + 45}
                        y={ny + 26}
                        fontSize="11"
                        fontWeight="900"
                        fill={Colors.text}
                        textAnchor="middle"
                      >
                        {node.label.length > 12 ? node.label.slice(0, 11) + '..' : node.label}
                      </SvgText>
                    </G>
                  );
                })}
              </Svg>
            </ScrollView>
          </NeoCard>

          {/* Step Walkthrough */}
          {steps.length > 0 ? (
            <NeoCard bg={Colors.butter} style={styles.stepCard}>
              <Text style={styles.stepTitle}>
                STEP {currentStep + 1} OF {steps.length}: {steps[currentStep].label}
              </Text>
              <Text style={styles.stepDesc}>{steps[currentStep].description}</Text>

              <View style={styles.stepControls}>
                <NeoButton
                  disabled={currentStep === 0}
                  onPress={() => setCurrentStep(s => Math.max(0, s - 1))}
                  style={styles.stepBtn}
                >
                  PREV
                </NeoButton>
                <NeoButton
                  action
                  disabled={currentStep >= steps.length - 1}
                  onPress={() => setCurrentStep(s => Math.min(steps.length - 1, s + 1))}
                  style={styles.stepBtn}
                >
                  NEXT STEP →
                </NeoButton>
              </View>
            </NeoCard>
          ) : null}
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
  inputCard: {
    marginBottom: 16,
  },
  genBtn: {
    marginTop: 8,
  },
  diagramWrapper: {
    gap: 14,
  },
  canvasCard: {
    padding: 14,
  },
  canvasHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  canvasTitle: {
    fontWeight: '900',
    fontSize: 14,
    color: Colors.text,
  },
  saveBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  stepCard: {
    padding: 16,
  },
  stepTitle: {
    fontWeight: '900',
    fontSize: 13,
    color: Colors.text,
    textTransform: 'uppercase',
  },
  stepDesc: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '600',
    marginTop: 6,
    lineHeight: 18,
  },
  stepControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  stepBtn: {
    minWidth: 100,
  },
});

