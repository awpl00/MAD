
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Student from './Student';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Information</Text>

      <Student
        name="Kalp"
        roll="01"
        course="B.Tech CSE"
      />

      <Student
        name="Rajesh"
        roll="02"
        course="B.Tech IT"
      />

      <Student
        name="Priyanka"
        roll="03"
        course="B.Tech CSE"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
