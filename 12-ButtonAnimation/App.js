
import React, { useRef } from 'react';
import { View, Text, Button, Animated, StyleSheet } from 'react-native';

export default function App() {
  const scale = useRef(new Animated.Value(1)).current;

  const startAnimation = () => {
    scale.stopAnimation();
    scale.setValue(1);

    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.5,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Button Animation</Text>

      <Animated.View
        style={[styles.box, { transform: [{ scale: scale }] }]}
      >
        <Text style={styles.text}>Animate Me</Text>
      </Animated.View>

      <Button
        title="Start Animation"
        onPress={startAnimation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 50,
  },
  box: {
    width: 150,
    height: 100,
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginBottom: 50,
  },
  text: {
    fontSize: 18,
    color: 'white',
  },
});
