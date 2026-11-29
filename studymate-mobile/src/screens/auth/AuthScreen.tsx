import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { NeoCard } from '../../components/common/NeoCard';
import { NeoButton } from '../../components/common/NeoButton';
import { NeoInput } from '../../components/common/NeoInput';
import { Colors } from '../../theme';
import { authService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const AuthScreen: React.FC = () => {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async () => {
    if (!email || !password || (!isLogin && !name)) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      const user = isLogin
        ? await authService.login(email.trim(), password)
        : await authService.register(name.trim(), email.trim(), password);

      await login(user);
    } catch (err: any) {
      const msg =
        err?.response?.data?.error ||
        'Cannot connect to the backend. Please check your connection to Spring Boot (127.0.0.1:8080).';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      const demoUser = await authService.googleAuth({
        email: 'demo.student@studymate.ai',
        name: 'Demo Student',
      });
      await login(demoUser);
    } catch {
      // Offline fallback demo user
      await login({
        id: 1,
        name: 'Demo Student',
        email: 'demo.student@studymate.ai',
        role: 'STUDENT',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.brandBox}>
          <Text style={styles.brandTitle}>STUDYMATE AI</Text>
          <Text style={styles.brandSubtitle}>Full-Stack AI Study Companion</Text>
        </View>

        <NeoCard bg={Colors.white} style={styles.card}>
          {/* Mode Switcher */}
          <View style={styles.toggleRow}>
            <NeoButton
              onPress={() => { setIsLogin(true); setErrorMsg(''); }}
              color={isLogin ? Colors.mint : Colors.grayLight}
              style={styles.toggleBtn}
            >
              Sign In
            </NeoButton>
            <NeoButton
              onPress={() => { setIsLogin(false); setErrorMsg(''); }}
              color={!isLogin ? Colors.mint : Colors.grayLight}
              style={styles.toggleBtn}
            >
              Register
            </NeoButton>
          </View>

          {errorMsg ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
            </View>
          ) : null}

          {!isLogin && (
            <NeoInput
              label="Full Name"
              placeholder="e.g. Alex Johnson"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          )}

          <NeoInput
            label="Email Address"
            placeholder="student@example.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <NeoInput
            label="Password"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <NeoButton
            action
            loading={loading}
            onPress={handleSubmit}
            style={styles.submitBtn}
          >
            {isLogin ? 'Sign In to StudyMate' : 'Create Free Account'}
          </NeoButton>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <NeoButton
            color={Colors.butter}
            onPress={handleDemoLogin}
            style={styles.demoBtn}
          >
            ⚡ Quick Continue (Guest/Demo)
          </NeoButton>
        </NeoCard>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    padding: 24,
    justifyContent: 'center',
    minHeight: '100%',
  },
  brandBox: {
    alignItems: 'center',
    marginBottom: 24,
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.text,
    letterSpacing: -1,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.grayDark,
    marginTop: 4,
  },
  card: {
    padding: 22,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  toggleBtn: {
    flex: 1,
  },
  errorBox: {
    backgroundColor: Colors.error,
    borderWidth: 2,
    borderColor: Colors.text,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.text,
  },
  submitBtn: {
    marginTop: 16,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 2,
    backgroundColor: Colors.grayLight,
  },
  dividerText: {
    fontWeight: '900',
    fontSize: 12,
    color: Colors.grayMedium,
    marginHorizontal: 10,
  },
  demoBtn: {
    marginTop: 4,
  },
});

