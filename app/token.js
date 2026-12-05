
import { View, Text, StyleSheet } from 'react-native';

export default function MyToken() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Queue Token</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Office</Text>
        <Text style={styles.value}>Examination Branch</Text>

        <Text style={styles.label}>Token Number</Text>
        <Text style={styles.token}>A-012</Text>

        <Text style={styles.label}>Queue Status</Text>
        <Text style={styles.status}>Waiting</Text>

        <Text style={styles.label}>People Ahead</Text>
        <Text style={styles.value}>3 Students</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#142B4A',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
  },
  label: {
    color: '#64748B',
    marginTop: 14,
  },
  value: {
    color: '#142B4A',
    fontSize: 17,
    marginTop: 5,
  },
  token: {
    color: '#245B91',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },
  status: {
    color: '#EA8A18',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
});
