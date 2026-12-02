
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [result, setResult] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Input App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Button
        title="Submit"
        onPress={() => setResult(name)}
      />

      <Text style={styles.result}>
        {result ? 'Hello, ' + result : ''}
      </Text>

      <Button
        title="Clear"
        color="red"
        onPress={() => {
          setName('');
          setResult('');
        }}
      />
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
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 12,
    fontSize: 18,
    marginBottom: 15,
  },
  result: {
    fontSize: 22,
    textAlign: 'center',
    margin: 20,
  },
});
