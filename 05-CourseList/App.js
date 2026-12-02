
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const courses = [
    'React Native',
    'Blockchain',
    'Big Data Analytics',
    'Software Testing',
    'Cloud Computing',
    'Machine Learning',
    'Cyber Security',
    'Computer Networks',
    'Database Management',
    'Operating Systems',
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course List</Text>

      <ScrollView>
        {courses.map((course, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.text}>
              {index + 1}. {course}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    padding: 25,
    marginBottom: 10,
    backgroundColor: '#eeeeee',
    borderRadius: 8,
  },
  text: {
    fontSize: 18,
  },
});
