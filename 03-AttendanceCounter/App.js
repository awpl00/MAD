
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [attendance, setAttendance] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Attendance</Text>

      <Text style={styles.text}>Student: Sarojini</Text>

      <Text style={styles.count}>
        Attendance: {attendance}
      </Text>

      <Button
        title="Mark Attendance"
        onPress={() => setAttendance(attendance + 1)}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Reset Attendance"
          onPress={() => setAttendance(0)}
          color="red"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
  },
  count: {
    fontSize: 24,
    textAlign: 'center',
    margin: 20,
  },
});
