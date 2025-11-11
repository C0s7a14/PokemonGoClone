import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Image, ActivityIndicator, Text, Pressable } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid'; 


const creatureImages = [
  require('../../assets/creature.png'),
  require('../../assets/creature2.jpg'),
  require('../../assets/creature3.jpg'),
  require('../../assets/creature4.jpg'),
  require('../../assets/creature5.jpg'),
  require('../../assets/creature6.jpg'),
  require('../../assets/creature7.png'),
  require('../../assets/creature8.png'),
  require('../../assets/creature9.png'),
  require('../../assets/creature10.jpg'),
];


function generateCreatures(lat, lon, count = 10) {
  return Array.from({ length: count }).map((_, i) => ({
    id: uuid.v4(), 
    name: `Monstro #${i + 1}`,
    latitude: lat + (Math.random() - 0.5) * 0.004,
    longitude: lon + (Math.random() - 0.5) * 0.004,
    image: creatureImages[Math.floor(Math.random() * creatureImages.length)],
  }));
}

export default function MapScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [creatures, setCreatures] = useState([]);


  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert('Permissão de localização é necessária para jogar!');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
      setCreatures(generateCreatures(loc.coords.latitude, loc.coords.longitude));
    })();
  }, []);


  useEffect(() => {
    if (!location) return;
    const interval = setInterval(() => {
      setCreatures(generateCreatures(location.latitude, location.longitude));
    }, 30000);
    return () => clearInterval(interval);
  }, [location]);

  const handleCapture = async (creature) => {
    try {
      const stored = await AsyncStorage.getItem('@inventory');
      const list = stored ? JSON.parse(stored) : [];
      list.push(creature);
      await AsyncStorage.setItem('@inventory', JSON.stringify(list));
      setCreatures((prev) => prev.filter((c) => c.id !== creature.id)); 
      alert(`${creature.name} capturado!`);
    } catch (error) {
      console.error('Erro ao capturar criatura:', error);
    }
  };

  if (!location) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  return (
    <View style={styles.container}>
    {/* TODO: Renderize o MapView aqui */}
    {/* Dicas para o MapView:
        - style: styles.map
        - showsUserLocation: true
        - region: latitude e longitude do estado `location`, com latitudeDelta e longitudeDelta = 0.01
    */}
    {/* TODO: Renderize os marcadores de cada criatura */}
    {/* Dicas:
        - Use creatures.map()
        - Cada Marker deve ter:
        - key único (c.id)
        - coordinate: { latitude: c.latitude, longitude: c.longitude }
        - Dentro do Marker, coloque a Image da criatura
        - Adicione onPress no Marker para chamar handleCapture(c)
      */}
      <Pressable style={styles.inventoryButton} onPress={() => navigation.navigate('Inventário')}>
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>🎒 Inventário</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1},
  map: { flex: 1 },
  inventoryButton: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    backgroundColor: '#0077ff',
    padding: 12,
    borderRadius: 5,
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  creatureImage: {
    width: 30,
    height: 40,
    borderRadius: 30, 
    borderWidth: 1,
    borderColor: '#fff',
  },
});




