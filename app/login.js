
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function Login() {
  const router = useRouter();
  const { role } = useLocalSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const roleName =
    role === 'student'
      ? 'Student'
      : role === 'staff'
      ? 'Staff'
      : 'Professor';

  function handleSignIn() {
    if (email.trim() === '' || password.trim() === '') {
      setError('Please enter both email and password.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');

    if (role === 'student') {
      router.replace('/offices');
    } else if (role === 'staff') {
      router.replace('/staff');
    } else if (role === 'professor') {
      router.replace('/professor');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Ready</Text>

      <Text style={styles.subtitle}>
        Sign in as {roleName}
      </Text>

      <View style={styles.demoNotice}>
        <Text style={styles.demoText}>DEMO ACCESS</Text>
        <Text style={styles.demoDescription}>
          Authentication is not connected yet.
          Enter any valid email and a password to continue.
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Email address"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error !== '' && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <Pressable
        style={styles.button}
        onPress={handleSignIn}
      >
        <Text style={styles.buttonText}>Sign In</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F2F5F9',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#142B4A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  demoNotice: {
    backgroundColor: '#E2EAF3',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  demoText: {
    color: '#142B4A',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  demoDescription: {
    color: '#64748B',
    textAlign: 'center',
    fontSize: 13,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  errorText: {
    color: '#DC2626',
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#142B4A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
