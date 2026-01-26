import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const dummyChats = [
  { id: '1', name: 'Alice', lastMessage: 'Hey!' },
  { id: '2', name: 'Bob', lastMessage: 'What’s up?' },
];

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
        Chats
      </Text>

      <FlatList
        data={dummyChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={{ paddingVertical: 12 }}>
            <Text style={{ fontSize: 16 }}>{item.name}</Text>
            <Text style={{ color: 'gray' }}>{item.lastMessage}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}