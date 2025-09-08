import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';

const roles = [
  { id: '1', name: 'Bag', icon: '🎒', screen: 'BagScreen' },
  { id: '2', name: 'Books', icon: '📔', screen: 'BooksScreen' },
  { id: '3', name: 'Dress', icon: '👗', screen: 'DressScreen' },
  { id: '4', name: 'Shoes', icon: '👞', screen: 'ShoesScreen' },
  { id: '5', name: 'Note-Book', icon: '📓', screen: 'NotebookScreen' },
  { id: '6', name: 'Tie-Belt', icon: '👔', screen: 'TieBeltScreen' },
  { id: '7', name: 'Lunch Box', icon: '🍚', screen: 'LunchBoxScreen' },
];

const IndusPublicSchool = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate(item.screen, { role: item })}>
      <View style={styles.card}>
        <Text style={styles.icon}>{item.icon}</Text>
        <Text style={styles.title} numberOfLines={2}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Header />
        <FlatList
          data={roles}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={{ justifyContent: 'space-around', marginBottom: 20 }}
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const CIRCLE_SIZE = 100;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2', // Optional: replace with your preferred solid background
  },
  innerContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.05)', // Optional: subtle background overlay
  },
  card: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    margin: 5,
  },
  icon: {
    fontSize: 40,
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2c3e50',
  },
});

export default IndusPublicSchool;
