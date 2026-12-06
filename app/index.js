
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function SignIn() {
  const router = useRouter();

  function selectRole(role) {
    router.push({
      pathname: '/login',
      params: { role: role },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Ready</Text>

      <Text style={styles.subtitle}>
        Your campus, made easier.
      </Text>

      <Text style={styles.heading}>
        Choose Your Role
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => selectRole('student')}
      >
        <Text style={styles.buttonText}>
          Sign In as Student
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => selectRole('staff')}
      >
        <Text style={styles.buttonText}>
          Sign In as Staff
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => selectRole('professor')}
      >
        <Text style={styles.buttonText}>
          Sign In as Professor
        </Text>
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
    marginTop: 8,
    marginBottom: 45,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#142B4A',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#142B4A',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
