import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { aiService, progressService } from '../../services/api';
import { Quiz } from '../../types/models';
import { useAuth } from '../../context/AuthContext';

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

export const QuizScreen: React.FC = () => {
  const { user } = useAuth();
  const [topic, setTopic] = useState('Data Structures');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [numQuestions, setNumQuestions] = useState(5);
  const [loading, setLoading] = useState(false);

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const startQuiz = async () => {
    if (!topic.trim() || loading) return;
    setLoading(true);
    setQuiz(null);
    setCurrentQ(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setQuizFinished(false);

    try {
      const data = await aiService.generateQuiz(topic.trim(), difficulty, numQuestions);
      setQuiz(data);
    } catch {
      Alert.alert('Error', 'Unable to generate quiz. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (option: string) => {
    if (submitted) return;
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption || !quiz) return;
    setSubmitted(true);
    const isCorrect = selectedOption === quiz.questions[currentQ].correctAnswer;
    if (isCorrect) {
      setScore(s => s + 1);
    }
  };

  const handleNext = async () => {
    if (!quiz) return;
    const isLast = currentQ >= quiz.questions.length - 1;

    if (isLast) {
      setQuizFinished(true);
      // Record progress to backend database
      try {
        await progressService.recordProgress({
          userId: user?.id || 1,
          topicName: quiz.topic || topic,
          correctAnswers: score,
          totalQuestions: quiz.questions.length,
        });
      } catch (e) {
        console.error('Failed to log progress to backend', e);
      }
    } else {
      setCurrentQ(q => q + 1);
      setSelectedOption(null);
      setSubmitted(false);
    }
  };

  const renderActiveQuestion = () => {
    if (!quiz) return null;
    const q = quiz.questions[currentQ];
    const isCorrect = selectedOption === q.correctAnswer;

    return (
      <View style={styles.quizBox}>
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <Text style={styles.qCounter}>
            QUESTION {currentQ + 1} OF {quiz.questions.length}
          </Text>
          <Text style={styles.scoreCounter}>SCORE: {score}</Text>
        </View>

        {/* Question Card */}
        <NeoCard bg={Colors.white} style={styles.questionCard}>
          <Text style={styles.questionText}>{q.question}</Text>

          {/* Options */}
          <View style={styles.optionsWrap}>
            {q.options.map((opt, idx) => {
              let optBg = Colors.white;
              if (submitted) {
                if (opt === q.correctAnswer) optBg = Colors.mint;
                else if (opt === selectedOption) optBg = Colors.error;
              } else if (selectedOption === opt) {
                optBg = Colors.butter;
              }

              return (
                <TouchableOpacity
                  key={idx}
                  activeOpacity={0.8}
                  disabled={submitted}
                  onPress={() => handleSelect(opt)}
                  style={[
                    styles.optionBtn,
                    { backgroundColor: optBg },
                    selectedOption === opt && styles.optionSelected,
                  ]}
                >
                  <Text style={styles.optionLetter}>{String.fromCharCode(65 + idx)}.</Text>
                  <Text style={styles.optionText}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Feedback banner */}
          {submitted ? (
            <View
              style={[
                styles.feedbackBox,
                { backgroundColor: isCorrect ? Colors.mint : Colors.error },
              ]}
            >
              <Text style={styles.feedbackTitle}>
                {isCorrect ? '✓ CORRECT!' : `✗ WRONG. Correct: "${q.correctAnswer}"`}
              </Text>
              <Text style={styles.feedbackExp}>{q.explanation}</Text>
            </View>
          ) : null}

          {/* Action button */}
          {!submitted ? (
            <NeoButton
              action
              disabled={!selectedOption}
              onPress={handleSubmitAnswer}
              style={styles.submitBtn}
            >
              SUBMIT ANSWER
            </NeoButton>
          ) : (
            <NeoButton
              color={Colors.text}
              onPress={handleNext}
              style={styles.submitBtn}
            >
              {currentQ >= quiz.questions.length - 1 ? 'FINISH QUIZ 🏆' : 'NEXT QUESTION →'}
            </NeoButton>
          )}
        </NeoCard>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>AI QUIZ CHALLENGE 🧠</Text>

      {/* Setup Form */}
      {!quiz || quizFinished ? (
        <NeoCard bg={Colors.white} style={styles.setupCard}>
          <NeoInput
            label="Quiz Topic"
            placeholder="e.g. Java Streams, SQL Indexes, Graph Theory..."
            value={topic}
            onChangeText={setTopic}
          />

          <Text style={styles.label}>DIFFICULTY</Text>
          <View style={styles.diffRow}>
            {DIFFICULTIES.map(d => (
              <TouchableOpacity
                key={d}
                onPress={() => setDifficulty(d)}
                style={[
                  styles.diffBtn,
                  difficulty === d && styles.diffBtnActive,
                ]}
              >
                <Text style={styles.diffText}>{d}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <NeoButton
            action
            loading={loading}
            onPress={startQuiz}
            style={styles.startBtn}
          >
            START CHALLENGE 🚀
          </NeoButton>
        </NeoCard>
      ) : null}

      {/* Finished Summary */}
      {quizFinished && quiz ? (
        <NeoCard bg={Colors.mint} style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>QUIZ COMPLETE! 🎉</Text>
          <Text style={styles.summaryScore}>
            {score} / {quiz.questions.length}
          </Text>
          <Text style={styles.summarySub}>
            Accuracy: {Math.round((score / quiz.questions.length) * 100)}%
          </Text>
          <Text style={styles.summaryNote}>
            Your results have been automatically recorded to your progress dashboard!
          </Text>
          <NeoButton
            color={Colors.text}
            onPress={startQuiz}
            style={styles.retryBtn}
          >
            TRY ANOTHER QUIZ ↻
          </NeoButton>
        </NeoCard>
      ) : null}

      {/* Active Question */}
      {quiz && !quizFinished ? renderActiveQuestion() : null}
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
  setupCard: {
    marginBottom: 16,
  },
  label: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.grayDark,
    marginTop: 8,
    marginBottom: 6,
  },
  diffRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  diffBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
    backgroundColor: Colors.grayLight,
    alignItems: 'center',
  },
  diffBtnActive: {
    backgroundColor: Colors.mint,
  },
  diffText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  startBtn: {
    marginTop: 6,
  },
  quizBox: {
    marginTop: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  qCounter: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  scoreCounter: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.text,
  },
  questionCard: {
    padding: 16,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 16,
  },
  optionsWrap: {
    gap: 10,
    marginBottom: 14,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.text,
  },
  optionSelected: {
    elevation: 2,
  },
  optionLetter: {
    fontWeight: '900',
    fontSize: 13,
    color: Colors.text,
    marginRight: 8,
  },
  optionText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  feedbackBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.text,
    marginVertical: 10,
  },
  feedbackTitle: {
    fontWeight: '900',
    fontSize: 13,
    color: Colors.text,
  },
  feedbackExp: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 4,
  },
  submitBtn: {
    marginTop: 8,
  },
  summaryCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  summaryScore: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.text,
    marginVertical: 8,
  },
  summarySub: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.text,
  },
  summaryNote: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 16,
  },
  retryBtn: {
    marginTop: 18,
    minWidth: 180,
  },
});

