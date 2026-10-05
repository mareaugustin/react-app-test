import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Exo8() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const loadCount = async () => {
      const saved = await AsyncStorage.getItem('count');
      if (saved) setCount(parseInt(saved));
    };
    loadCount();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('count', count.toString());
  }, [count]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Compteur : {count}</Text>
      <Button title="➕" onPress={() => setCount(c => c + 1)} />
    </View>
  );
}