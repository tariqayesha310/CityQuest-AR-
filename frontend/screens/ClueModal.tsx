import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface POI {
  lat: number;
  lon: number;
  description: string;
  clue: string;
  arAssetId?: string;
}

const ClueModal: React.FC = ({ route, navigation }: any) => {
  const { poi }: { poi: POI } = route.params;

  const handleARPress = () => {
    navigation.navigate('AR', { poi });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clue</Text>
      <Text style={styles.clue}>{poi.clue}</Text>
      <TouchableOpacity style={styles.button} onPress={handleARPress}>
        <Text style={styles.buttonText}>View in AR</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  clue: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});

export default ClueModal;
