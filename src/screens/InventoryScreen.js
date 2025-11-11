import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function InventoryScreen() {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem('@inventory');
      if (stored) setInventory(JSON.parse(stored));
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seus Monstros Capturados</Text>
      <FlatList
        data={inventory}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.image} style={{ width: 50, height: 50 }} />
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>Nenhum monstro capturado ainda 😢</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 40 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    width: '90%',
  },
  name: { marginLeft: 15, fontSize: 16 },
});
