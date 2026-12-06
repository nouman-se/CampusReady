
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function StaffDashboard() {
    const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Staff Dashboard</Text>
      <Text style={styles.subtitle}>Examination Branch</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Current Availability</Text>
        <Text style={styles.status}>Available</Text>

        <Text style={styles.label}>Queue Status</Text>
        <Text style={styles.value}>Open</Text>

        <Text style={styles.label}>Students Waiting</Text>
        <Text style={styles.number}>5</Text>
      </View>

     <Pressable
      style={styles.button}
      onPress={() => router.push('/queue')}
>
      <Text style={styles.buttonText}>Manage Queue</Text>
</Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F2F5F9',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#142B4A',
  },
  subtitle: {
    color: '#64748B',
    marginTop: 5,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },
  label: {
    color: '#64748B',
    marginTop: 12,
  },
  status: {
    color: '#16A34A',
    fontSize: 20,
    fontWeight: 'bold',
  },
  value: {
    color: '#142B4A',
    fontSize: 18,
  },
  number: {
    color: '#245B91',
    fontSize: 30,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#142B4A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
