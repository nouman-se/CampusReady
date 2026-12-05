
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const offices = [
  { id: '1', name: 'Examination Branch', status: 'Available' },
  { id: '2', name: 'Student Affairs', status: 'Busy' },
  { id: '3', name: 'Department Office', status: 'Available' },
  { id: '4', name: 'Fee Section', status: 'Unavailable' },
];

export default function Offices() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>University Offices</Text>
      <Text style={styles.subtitle}>Check office availability</Text>

      <FlatList
        data={offices}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.officeCard}
            onPress={() => router.push(`/office/${item.id}`)}
          >
            <Text style={styles.officeName}>{item.name}</Text>
            <Text style={styles.status}>{item.status}</Text>
            <Text style={styles.details}>View Details →</Text>
          </Pressable>
        )}
      />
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
  },
  subtitle: {
    color: '#64748B',
    marginTop: 5,
    marginBottom: 20,
  },
  officeCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 10,
    marginBottom: 12,
  },
  officeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142B4A',
  },
  status: {
    color: '#16A34A',
    marginTop: 8,
  },
  details: {
    color: '#245B91',
    marginTop: 10,
  },
});
