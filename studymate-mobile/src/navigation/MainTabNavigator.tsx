import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet, Platform } from 'react-native';
import { Colors, Borders } from '../theme';
import { MainTabParamList } from './types';

// Screens
import { DashboardScreen } from '../screens/dashboard/DashboardScreen';
import { AITutorScreen } from '../screens/ai/AITutorScreen';
import { TopicsScreen } from '../screens/topics/TopicsScreen';
import { CodeScreen } from '../screens/code/CodeScreen';
import { VisualizeScreen } from '../screens/visualize/VisualizeScreen';
import { QuizScreen } from '../screens/quiz/QuizScreen';
import { NotesScreen } from '../screens/notes/NotesScreen';
import { ProgressScreen } from '../screens/progress/ProgressScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.text,
          elevation: 4,
        },
        headerTitleStyle: {
          fontWeight: '900',
          color: Colors.white,
          fontSize: 16,
        },
        tabBarStyle: {
          backgroundColor: Colors.text,
          borderTopWidth: 3,
          borderTopColor: Colors.text,
          height: Platform.OS === 'android' ? 62 : 80,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: Colors.mint,
        tabBarInactiveTintColor: Colors.grayLight,
        tabBarLabelStyle: {
          fontWeight: '900',
          fontSize: 10,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'STUDYMATE AI',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="AITutor"
        component={AITutorScreen}
        options={{
          title: 'AI TUTOR CHAT',
          tabBarLabel: 'Tutor',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>💬</Text>,
        }}
      />
      <Tab.Screen
        name="Topics"
        component={TopicsScreen}
        options={{
          title: 'TOPIC EXPLAINER',
          tabBarLabel: 'Topics',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>📚</Text>,
        }}
      />
      <Tab.Screen
        name="Code"
        component={CodeScreen}
        options={{
          title: 'CODE EXPLAINER',
          tabBarLabel: 'Code',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>💻</Text>,
        }}
      />
      <Tab.Screen
        name="Visualize"
        component={VisualizeScreen}
        options={{
          title: 'AI VISUALIZER',
          tabBarLabel: 'Visualize',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>👁️</Text>,
        }}
      />
      <Tab.Screen
        name="Quizzes"
        component={QuizScreen}
        options={{
          title: 'AI QUIZZES',
          tabBarLabel: 'Quiz',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>🧠</Text>,
        }}
      />
      <Tab.Screen
        name="Notes"
        component={NotesScreen}
        options={{
          title: 'STUDY NOTES',
          tabBarLabel: 'Notes',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>📝</Text>,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: 'YOUR PROGRESS',
          tabBarLabel: 'Stats',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>📈</Text>,
        }}
      />
    </Tab.Navigator>
  );
};

