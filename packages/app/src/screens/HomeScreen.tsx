// packages/app/src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

const fetchListings = async () => {
  const { data } = await axios.get('http://localhost:4000/api/listings');
  return data;
};

export const HomeScreen = () => {
  const { data, isLoading, refetch } = useQuery(['listings'], fetchListings);

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Refresh" onPress={() => refetch()} />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 8, borderBottomWidth: 1 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text>{`Price: ZMW ${item.price}`}</Text>
          </View>
        )}
      />
    </View>
  );
};
