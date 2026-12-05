
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function SignIn() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Ready</Text>
      <Text style={styles.subtitle}>Your campus, made easier.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email address"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
      />

      <Pressable
        style={styles.button}
        onPress={() => router.push('/offices')}
      >
        <Text style={styles.buttonText}>Sign In as Student</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryButton}
        onPress={() => router.push('/staff')}
      >
        <Text style={styles.secondaryButtonText}>Sign In as Staff</Text>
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
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 35,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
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
  secondaryButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  secondaryButtonText: {
    color: '#245B91',
    fontWeight: 'bold',
  },
});
