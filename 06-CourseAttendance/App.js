
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [react, setReact] = useState(0);
  const [blockchain, setBlockchain] = useState(0);
  const [bigData, setBigData] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course Attendance</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          React Native: {react}
        </Text>
        <Button
          title="Mark Attendance"
          onPress={() => setReact(react + 1)}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>
          Blockchain: {blockchain}
        </Text>
        <Button
          title="Mark Attendance"
          onPress={() => setBlockchain(blockchain + 1)}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>
          Big Data: {bigData}
        </Text>
        <Button
          title="Mark Attendance"
          onPress={() => setBigData(bigData + 1)}
        />
      </View>

      <Text style={styles.total}>
        Total Attendance: {react + blockchain + bigData}
      </Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    padding: 15,
    marginBottom: 15,
    backgroundColor: '#eeeeee',
    borderRadius: 8,
  },
  text: {
    fontSize: 20,
    marginBottom: 10,
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
