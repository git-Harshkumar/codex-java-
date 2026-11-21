import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { aiService } from '../../services/api';
import { setBaseUrl, DEFAULT_BASE_URL } from '../../services/api/axiosInstance';
import { storageService } from '../../services/storage';

export const ProfileSettingsScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const [apiKey, setApiKey] = useState('');
  const [savingKey, setSavingKey] = useState(false);
  const [serverUrl, setServerUrl] = useState(DEFAULT_BASE_URL);
  const [savingUrl, setSavingUrl] = useState(false);

  const handleSaveApiKey = async () => {
    if (!apiKey.trim()) return;
    setSavingKey(true);
    try {
      await aiService.saveApiKey(apiKey.trim());
      Alert.alert('Success', 'Gemini API key updated in backend.');
      setApiKey('');
    } catch {
      Alert.alert('Error', 'Failed to update API key on Spring Boot.');
    } finally {
      setSavingKey(false);
    }
  };

  const handleSaveServerUrl = async () => {
    if (!serverUrl.trim()) return;
    setSavingUrl(true);
    try {
      setBaseUrl(serverUrl.trim());
      await storageService.saveCustomBaseUrl(serverUrl.trim());
      Alert.alert('Updated', `Backend URL set to: ${serverUrl.trim()}`);
    } catch {
      Alert.alert('Error', 'Failed to save server URL.');
    } finally {
      setSavingUrl(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>PROFILE & SETTINGS ⚙️</Text>

      {/* User Profile Card */}
      <NeoCard bg={Colors.lavender} style={styles.card}>
        <Text style={styles.sectionHeader}>STUDENT PROFILE</Text>
        <Text style={styles.userName}>{(user?.name || 'Student').toUpperCase()}</Text>
        <Text style={styles.userEmail}>{user?.email || 'student@studymate.ai'}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>ROLE: {user?.role || 'STUDENT'}</Text>
        </View>
      </NeoCard>

      {/* Backend Connection Settings */}
      <NeoCard bg={Colors.white} style={styles.card}>
        <Text style={styles.sectionHeader}>SERVER CONNECTION (ANDROID)</Text>
        <Text style={styles.hintText}>
          Default: http://10.0.2.2:8080 (Android Emulator host machine).
        </Text>
        <NeoInput
          placeholder="http://10.0.2.2:8080"
          value={serverUrl}
          onChangeText={setServerUrl}
        />
        <NeoButton
          color={Colors.butter}
          loading={savingUrl}
          onPress={handleSaveServerUrl}
          style={styles.saveBtn}
        >
          UPDATE BACKEND URL
        </NeoButton>
      </NeoCard>

      {/* AI API Key Configuration */}
      <NeoCard bg={Colors.white} style={styles.card}>
        <Text style={styles.sectionHeader}>AI API KEY CONFIGURATION</Text>
        <Text style={styles.hintText}>
          Injects new Gemini API Key straight into the Spring Boot backend runtime.
        </Text>
        <NeoInput
          placeholder="Enter Gemini API Key..."
          secureTextEntry
          value={apiKey}
          onChangeText={setApiKey}
        />
        <NeoButton
          action
          loading={savingKey}
          onPress={handleSaveApiKey}
          style={styles.saveBtn}
        >
          SAVE API KEY
        </NeoButton>
      </NeoCard>

      {/* Logout */}
      <NeoButton
        color={Colors.error}
        onPress={handleLogout}
        style={styles.logoutBtn}
      >
        LOG OUT OF ACCOUNT 🚪
      </NeoButton>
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
    padding: 16,
  },
  sectionHeader: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.grayDark,
    marginBottom: 8,
  },
  userName: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  userEmail: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 2,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.mint,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: Colors.text,
    marginTop: 10,
  },
  roleText: {
    fontWeight: '900',
    fontSize: 10,
    color: Colors.text,
  },
  hintText: {
    fontSize: 12,
    color: Colors.grayDark,
    fontWeight: '600',
    marginBottom: 8,
  },
  saveBtn: {
    marginTop: 8,
  },
  logoutBtn: {
    marginTop: 12,
  },
});

