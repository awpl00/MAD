
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>Student Profile</Text>

      <Image
        source={require('./assets/student.jpg')}
        style={styles.image}
      />

      <Text style={styles.name}>Soham Supekar</Text>
      <Text style={styles.details}>Course: B.Tech CSE</Text>
      <Text style={styles.details}>Year: Final Year</Text>
      <Text style={styles.details}>Division: C</Text>
      <Text style={styles.details}>University: PCU</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  details: {
    fontSize: 18,
    marginTop: 10,
  },
});
