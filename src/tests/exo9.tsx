import React from 'react';
import { View, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Exo9() {
  return (
    <View style={{ marginTop: 100 }}>
      <Button
        title="Sauver"
        onPress={() => AsyncStorage.setItem('test', 'Hello')}
      />
      <Button
        title="Lire"
        onPress={async () => {
          const v = await AsyncStorage.getItem('test');
          console.log(v);
        }}
      />
      <Button
        title="Supprimer"
        onPress={() => AsyncStorage.removeItem('test')}
      />
    </View>
  );
}