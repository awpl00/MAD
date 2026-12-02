
import React, { useState, useRef } from 'react';
import {
  View, Text, Button, Image, Alert, StyleSheet
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [ready, setReady] = useState(false);
  const cameraRef = useRef(null);

  const capturePhoto = async () => {
    if (cameraRef.current && ready) {
      try {
        const picture = await cameraRef.current.takePictureAsync();

        setPhoto(picture.uri);
        setReady(false);
      } catch (error) {
        Alert.alert('Error', 'Could not capture photo');
      }
    }
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Checking permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>
          Camera Permission Required
        </Text>

        <Button
          title="Grant Permission"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Capture Photo</Text>

      {photo ? (
        <>
          <Image
            source={{ uri: photo }}
            style={styles.camera}
          />

          <Button
            title="Retake Photo"
            onPress={() => setPhoto(null)}
          />
        </>
      ) : (
        <>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            onCameraReady={() => setReady(true)}
          />

          <Button
            title="Capture Photo"
            onPress={capturePhoto}
            disabled={!ready}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  camera: {
    flex: 1,
    marginBottom: 20,
    borderRadius: 10,
  },
});
