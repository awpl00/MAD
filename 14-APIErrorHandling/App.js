
import React, { useState } from 'react';
import {
  View, Text, Button, ActivityIndicator, StyleSheet
} from 'react-native';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    setData(null);

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/1'
      );

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError('Failed to fetch data. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API Data</Text>

      <Button
        title="Fetch Data"
        onPress={fetchData}
        disabled={loading}
      />

      {loading && (
        <ActivityIndicator size="large" color="blue" />
      )}

      {error !== '' && (
        <Text style={{ color: 'red', marginTop: 20 }}>
          {error}
        </Text>
      )}

      {data && (
        <View style={styles.card}>
          <Text>Name: {data.name}</Text>
          <Text>Email: {data.email}</Text>
          <Text>Phone: {data.phone}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#eeeeee',
    borderRadius: 8,
  },
});
