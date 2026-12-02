
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Student(props) {
  return (
    <View style={styles.card}>
      <Text>Name: {props.name}</Text>
      <Text>Roll No: {props.roll}</Text>
      <Text>Course: {props.course}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    margin: 10,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: '#eeeeee',
  },
});
