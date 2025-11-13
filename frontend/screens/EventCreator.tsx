import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

interface POI {
  lat: number;
  lon: number;
  description: string;
  clue: string;
  arAssetId?: string;
}

const EventCreator: React.FC = ({ navigation }: any) => {
  const [eventName, setEventName] = useState('');
  const [pois, setPois] = useState<POI[]>([{ lat: 37.7749, lon: -122.4194, description: 'Golden Gate Bridge', clue: 'Find the iconic red bridge' }]);

  const addPOI = () => {
    setPois([...pois, { lat: 0, lon: 0, description: '', clue: '' }]);
  };

  const updatePOI = (index: number, field: keyof POI, value: string | number) => {
    const updatedPois = [...pois];
    updatedPois[index] = { ...updatedPois[index], [field]: value };
    setPois(updatedPois);
  };

  const createEvent = async () => {
    try {
      await axios.post('http://localhost:3001/api/events', { name: eventName, pois });
      navigation.goBack();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Create Event</Text>
      <TextInput
        style={styles.input}
        placeholder="Event Name"
        value={eventName}
        onChangeText={setEventName}
      />
      <TouchableOpacity style={styles.button} onPress={addPOI}>
        <Text style={styles.buttonText}>Add POI</Text>
      </TouchableOpacity>
      {pois.map((poi, index) => (
        <View key={index} style={styles.poiContainer}>
          <Text style={styles.poiLabel}>POI {index + 1}</Text>
          <TextInput
            style={styles.input}
            placeholder="Latitude"
            keyboardType="numeric"
            value={poi.lat.toString()}
            onChangeText={(value) => updatePOI(index, 'lat', parseFloat(value))}
          />
          <TextInput
            style={styles.input}
            placeholder="Longitude"
            keyboardType="numeric"
            value={poi.lon.toString()}
            onChangeText={(value) => updatePOI(index, 'lon', parseFloat(value))}
          />
          <TextInput
            style={styles.input}
            placeholder="Description"
            value={poi.description}
            onChangeText={(value) => updatePOI(index, 'description', value)}
          />
          <TextInput
            style={styles.input}
            placeholder="Clue"
            value={poi.clue}
            onChangeText={(value) => updatePOI(index, 'clue', value)}
          />
          {pois.length > 1 && (
            <TouchableOpacity style={styles.removeButton} onPress={() => setPois(pois.filter((_, i) => i !== index))}>
              <Text style={styles.removeButtonText}>Remove POI</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
      <TouchableOpacity style={styles.button} onPress={createEvent}>
        <Text style={styles.buttonText}>Create Event</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  poiContainer: {
    marginBottom: 20,
  },
  poiLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#FF3B30',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default EventCreator;
