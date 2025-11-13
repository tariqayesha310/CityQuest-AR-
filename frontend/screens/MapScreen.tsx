import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text, ScrollView } from 'react-native';
import axios from 'axios';

interface POI {
  lat: number;
  lon: number;
  description: string;
  clue: string;
  arAssetId?: string;
}

interface Event {
  id: number;
  name: string;
  pois: POI[];
}

const MapScreen: React.FC = ({ navigation }: any) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/events');
      setEvents(response.data);
      if (response.data.length > 0) {
        setSelectedEvent(response.data[0]); // Select first event for MVP
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handlePOIPress = (poi: POI) => {
    navigation.navigate('Clue', { poi });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate('EventCreator')}>
        <Text style={styles.createButtonText}>Create Event</Text>
      </TouchableOpacity>
      <Text style={styles.title}>CityQuest AR - Map View</Text>
      <ScrollView style={styles.map}>
        {selectedEvent ? (
          <View>
            <Text style={styles.eventTitle}>{selectedEvent.name}</Text>
            {selectedEvent.pois.map((poi, index) => (
              <TouchableOpacity key={index} style={styles.poiItem} onPress={() => handlePOIPress(poi)}>
                <Text style={styles.poiText}>{poi.description}</Text>
                <Text style={styles.poiCoords}>Lat: {poi.lat}, Lon: {poi.lon}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Text style={styles.noEvents}>No events available. Create one!</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  createButton: {
    position: 'absolute',
    top: 10,
    right: 20,
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    zIndex: 1,
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  map: {
    flex: 1,
    paddingHorizontal: 20,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  poiItem: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },
  poiText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  poiCoords: {
    fontSize: 14,
    color: '#666',
  },
  noEvents: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});

export default MapScreen;
