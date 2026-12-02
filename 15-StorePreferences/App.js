
import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, Alert, StyleSheet
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [name, setName] = useState('');

  const saveData = async () => {
    try {
      await AsyncStorage.setItem('username', name);
      Alert.alert('Success', 'Preference saved!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save data');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Preferences</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your preferred name"
        value={name}
        onChangeText={setName}
      />

      <Button
        title="Save Preference"
        onPress={saveData}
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
    borderRadius: 5,
    padding: 12,
    marginBottom: 20,
    fontSize: 18,
  },
});
