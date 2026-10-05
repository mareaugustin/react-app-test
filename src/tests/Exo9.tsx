import React from 'react';
import { View, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Exo10() {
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

/////////////////////////////////////

// import React, { useState, useEffect } from 'react';
// import { View, Text, Button } from 'react-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// export default function Exo10() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const loadCount = async () => {
//       const saved = await AsyncStorage.getItem('count');
//       if (saved) setCount(parseInt(saved));
//     };
//     loadCount();
//   }, []);

//   useEffect(() => {
//     AsyncStorage.setItem('count', count.toString());
//   }, [count]);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Compteur : {count}</Text>
//       <Button title="➕" onPress={() => setCount(c => c + 1)} />
//     </View>
//   );
// }



///////////////////////////
//Exemple 1 : Sauvegarder un token JWT

// const saveToken = async (token) => {
//   try {
//     await AsyncStorage.setItem('userToken', token);
//     console.log('Token sauvegardé');
//   } catch (e) {
//     console.error('Erreur sauvegarde token', e);
//   }
// };

// //Exemple 2 : Lire le token
// const getToken = async () => {
//   try {
//     const token = await AsyncStorage.getItem('userToken');
//     if (token !== null) {
//       console.log('Token trouvé :', token);
//       return token;
//     }
//   } catch (e) {
//     console.error('Erreur lecture token', e);
//   }
// };

// // Exemple 3 : Supprimer le token (logout)
// const logout = async () => {
//   await AsyncStorage.removeItem('userToken');
// };

// //Exemple 4 : Stocker un objet utilisateur

// //Sauvegarde
// const user = {
//   id: 1,
//   name: 'Dieudonné',
//   email: 'user@email.com',
// };

// const saveUser = async () => {
//   await AsyncStorage.setItem('user', JSON.stringify(user));
// };

// //Lecture
// const getUser = async () => {
//   const data = await AsyncStorage.getItem('user');
//   return data ? JSON.parse(data) : null;
// };

// // Exemple réel : Auth automatique au démarrage

// useEffect(() => {
//   const checkAuth = async () => {
//     const token = await AsyncStorage.getItem('userToken');
//     if (token) {
//       console.log('Utilisateur connecté');
//     } else {
//       console.log('Utilisateur non connecté');
//     }
//   };

//   checkAuth();
// }, []);








// setItem(key, value)	Sauvegarder
// getItem(key)	Lire
// removeItem(key)	Supprimer
// clear()	Tout effacer
// multiSet()	Plusieurs valeurs
// multiGet()	Lire plusieurs