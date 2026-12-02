
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(response => {
        if (!response.ok) throw new Error('Request failed');
        return response.json();
      })
      .then(data => setUser(data))
      .catch(() => setError('Failed to fetch data'));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API User Information</Text>

      {error ? (
        <Text>{error}</Text>
      ) : user ? (
        <View style={styles.card}>
          <Text style={styles.text}>ID: {user.id}</Text>
          <Text style={styles.text}>Name: {user.name}</Text>
          <Text style={styles.text}>Email: {user.email}</Text>
          <Text style={styles.text}>Phone: {user.phone}</Text>
          <Text style={styles.text}>City: {user.address.city}</Text>
        </View>
      ) : (
        <ActivityIndicator size="large" color="blue" />
      )}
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
    backgroundColor: '#eeeeee',
    padding: 20,
    borderRadius: 10,
  },
  text: {
    fontSize: 17,
    marginBottom: 10,
  },
});
