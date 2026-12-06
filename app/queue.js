
import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

const initialStudents = [
  { id: '1', token: 'A-012', name: 'Student 1', status: 'Waiting' },
  { id: '2', token: 'A-013', name: 'Student 2', status: 'Waiting' },
  { id: '3', token: 'A-014', name: 'Student 3', status: 'Waiting' },
];

export default function QueueManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [currentToken, setCurrentToken] = useState('A-011');

  function callNextStudent() {
    if (students.length === 0) {
      return;
    }

    const nextStudent = students[0];

    setCurrentToken(nextStudent.token);

    setStudents((previousStudents) =>
      previousStudents.slice(1)
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Queue Management</Text>
      <Text style={styles.subtitle}>Examination Branch</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Current Token</Text>
        <Text style={styles.token}>{currentToken}</Text>
        <Text style={styles.status}>Queue is Open</Text>
      </View>

      <Text style={styles.heading}>Waiting Students</Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.studentCard}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.tokenNumber}>{item.token}</Text>
            </View>

            <Text style={styles.status}>{item.status}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No students are waiting.
          </Text>
        }
      />

      <Pressable
        style={[
          styles.button,
          students.length === 0 && styles.disabledButton,
        ]}
        onPress={callNextStudent}
        disabled={students.length === 0}
      >
        <Text style={styles.buttonText}>
          {students.length === 0
            ? 'No Students Waiting'
            : 'Call Next Student'}
        </Text>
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
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  label: {
    color: '#64748B',
  },
  token: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#245B91',
    marginTop: 5,
  },
  status: {
    color: '#16A34A',
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#142B4A',
    marginTop: 25,
    marginBottom: 12,
  },
  studentCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontWeight: 'bold',
    color: '#142B4A',
  },
  tokenNumber: {
    color: '#64748B',
    marginTop: 4,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 15,
  },
  button: {
    backgroundColor: '#142B4A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  disabledButton: {
    backgroundColor: '#94A3B8',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
