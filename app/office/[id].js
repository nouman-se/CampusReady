
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

const offices = {
  '1': {
    name: 'Examination Branch',
    location: 'Administration Block',
    hours: '9:00 AM - 4:00 PM',
    status: 'Available',
  },
  '2': {
    name: 'Student Affairs',
    location: 'Student Center',
    hours: '9:00 AM - 4:00 PM',
    status: 'Busy',
  },
  '3': {
    name: 'Department Office',
    location: 'Academic Block',
    hours: '9:00 AM - 4:00 PM',
    status: 'Available',
  },
  '4': {
    name: 'Fee Section',
    location: 'Administration Block',
    hours: '9:00 AM - 4:00 PM',
    status: 'Unavailable',
  },
};

export default function OfficeDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const office = offices[id];

  if (!office) {
    return <Text>Office not found.</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{office.name}</Text>

      <Text style={styles.label}>Location</Text>
      <Text style={styles.value}>{office.location}</Text>

      <Text style={styles.label}>Working Hours</Text>
      <Text style={styles.value}>{office.hours}</Text>

      <Text style={styles.label}>Current Availability</Text>

      <Text
        style={[
          styles.status,
          {
            color:
              office.status === 'Available'
                ? '#16A34A'
                : office.status === 'Busy'
                ? '#EA8A18'
                : '#DC2626',
          },
        ]}
      >
        {office.status}
      </Text>

      {office.status === 'Available' && (
        <Pressable
          style={styles.button}
          onPress={() => router.push('/token')}
        >
          <Text style={styles.buttonText}>Join Queue</Text>
        </Pressable>
      )}

      {office.status !== 'Available' && (
        <Text style={styles.notice}>
          Queue joining is currently unavailable for this office.
        </Text>
      )}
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
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 18,
  },
  value: {
    fontSize: 17,
    color: '#142B4A',
    marginTop: 5,
  },
  status: {
    fontSize: 17,
    marginTop: 5,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#142B4A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  notice: {
    color: '#64748B',
    marginTop: 25,
    textAlign: 'center',
  },
});
