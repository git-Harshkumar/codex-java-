import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Clipboard,
  Alert,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { aiService } from '../../services/api';
import { MainTabParamList } from '../../navigation/types';

interface Message {
  id: string;
  sender: 'STUDYMATE AI' | 'YOU';
  text: string;
  color?: string;
}

const ACTION_PILLS = [
  'EXPLAIN SIMPLER',
  'SHOW CODE EXAMPLE',
  'TEST MY KNOWLEDGE',
  'REAL-WORLD ANALOGY',
];

export const AITutorScreen: React.FC = () => {
  const route = useRoute<RouteProp<MainTabParamList, 'AITutor'>>();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'STUDYMATE AI',
      text: "Hello! I'm StudyMate AI. Ask me any computer science, algorithm, or technical question, and I'll break it down for you!",
      color: Colors.lavender,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (route.params?.initialQuestion) {
      handleSend(route.params.initialQuestion);
    }
  }, [route.params?.initialQuestion]);

  const handleSend = async (questionText?: string) => {
    const textToSend = questionText || inputText;
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'YOU',
      text: textToSend.trim(),
      color: Colors.mint,
    };

    setMessages(prev => [...prev, userMsg]);
    if (!questionText) setInputText('');
    setLoading(true);

    try {
      const response = await aiService.ask(textToSend.trim());
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'STUDYMATE AI',
        text: response,
        color: Colors.lavender,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'STUDYMATE AI',
        text: '⚠️ Unable to connect to Spring Boot backend. Please verify your connection at 127.0.0.1:8080.',
        color: Colors.error,
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    Clipboard.setString(text);
    Alert.alert('Copied', 'Message content copied to clipboard.');
  };

  const renderMessageItem = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'YOU';
    return (
      <View style={[styles.msgRow, isUser && styles.msgRowUser]}>
        <NeoCard bg={item.color || Colors.white} style={styles.bubble}>
          <View style={styles.bubbleHeader}>
            <Text style={styles.sender}>{item.sender}</Text>
            <TouchableOpacity onPress={() => copyToClipboard(item.text)}>
              <Text style={styles.copyBtn}>📋 COPY</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.msgText}>{item.text}</Text>
        </NeoCard>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessageItem}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Action Pills */}
      <View style={styles.pillsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {ACTION_PILLS.map((pill, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.8}
              onPress={() => handleSend(`Can you ${pill.toLowerCase()} for the previous topic?`)}
              style={styles.actionPill}
            >
              <Text style={styles.pillText}>[ {pill} ]</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Input Row */}
      <View style={styles.inputContainer}>
        <NeoInput
          placeholder="Ask a question..."
          value={inputText}
          onChangeText={setInputText}
          style={styles.textInput}
        />
        <NeoButton
          action
          loading={loading}
          onPress={() => handleSend()}
          style={styles.sendBtn}
        >
          SEND
        </NeoButton>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  list: {
    padding: 16,
    paddingBottom: 20,
  },
  msgRow: {
    marginBottom: 14,
    maxWidth: '90%',
    alignSelf: 'flex-start',
  },
  msgRowUser: {
    alignSelf: 'flex-end',
  },
  bubble: {
    padding: 14,
  },
  bubbleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(26,26,26,0.15)',
    paddingBottom: 4,
  },
  sender: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  copyBtn: {
    fontWeight: '900',
    fontSize: 10,
    color: Colors.text,
  },
  msgText: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
    fontWeight: '600',
  },
  pillsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: Colors.white,
    borderTopWidth: 2,
    borderTopColor: Colors.text,
  },
  actionPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: Colors.butter,
    borderWidth: 2,
    borderColor: Colors.text,
    marginRight: 8,
  },
  pillText: {
    fontWeight: '900',
    fontSize: 11,
    color: Colors.text,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderTopWidth: 2,
    borderTopColor: Colors.text,
    gap: 8,
  },
  textInput: {
    flex: 1,
    marginVertical: 0,
  },
  sendBtn: {
    minWidth: 80,
  },
});

