
import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, Alert, StyleSheet
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');

  const saveData = async () => {
    try {
      await AsyncStorage.setItem('username', name);
      Alert.alert('Success', 'Data saved!');
      setName('');
    } catch (error) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  const retrieveData = async () => {
    try {
      const value = await AsyncStorage.getItem('username');
      setSavedName(value ?? 'No data found');
    } catch (error) {
      Alert.alert('Error', 'Failed to retrieve data');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Retrieve User Data</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Button title="Save Data" onPress={saveData} />

      <View style={{ marginTop: 15 }}>
        <Button
          title="Retrieve Data"
          onPress={retrieveData}
        />
      </View>

      <Text style={styles.result}>
        Saved Name: {savedName}
      </Text>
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
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    fontSize: 18,
  },
  result: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 25,
  },
});
