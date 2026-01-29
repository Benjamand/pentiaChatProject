import firestore from '@react-native-firebase/firestore';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

type Chat = {
  id: string;
  name: string;
};

export default function HomeScreen() {
  const [chats, setChats] = useState<Chat[]>([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('Chats')
      .onSnapshot(snapshot => {
        const chatList = snapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as { name: string }),
        }));

        setChats(chatList);
      });

    return unsubscribe;
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
        Chats
      </Text>

      <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ paddingVertical: 12 }}
            onPress={() => console.log('Open chat:', item.id)}
          >
            <Text style={{ fontSize: 16 }}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}