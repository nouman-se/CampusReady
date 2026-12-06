
import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

export default function Professor() {
  const [availability, setAvailability] = useState('Available');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Professor Dashboard</Text>

      <Text style={styles.subtitle}>
        Manage your office availability
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Your Current Availability</Text>

        <Text
          style={[
            styles.status,
            {
              color:
                availability === 'Available'
                  ? '#16A34A'
                  : availability === 'Busy'
                  ? '#EA8A18'
                  : '#DC2626',
            },
          ]}
        >
          {availability}
        </Text>
      </View>

      <Text style={styles.heading}>Update Availability</Text>

      <Pressable
        style={[styles.button, styles.availableButton]}
        onPress={() => setAvailability('Available')}
      >
        <Text style={styles.buttonText}>Available</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.busyButton]}
        onPress={() => setAvailability('Busy')}
      >
        <Text style={styles.buttonText}>Busy</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.unavailableButton]}
        onPress={() => setAvailability('Unavailable')}
      >
        <Text style={styles.buttonText}>Unavailable</Text>
      </Pressable>

      <Text style={styles.note}>
        Demo mode: Availability changes are temporary
        and are not saved to a database.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#F2F5F9',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#142B4A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  label: {
    fontSize: 16,
    color: '#64748B',
  },
  status: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#142B4A',
    marginBottom: 12,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  availableButton: {
    backgroundColor: '#16A34A',
  },
  busyButton: {
    backgroundColor: '#EA8A18',
  },
  unavailableButton: {
    backgroundColor: '#DC2626',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  note: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 15,
  },
});
