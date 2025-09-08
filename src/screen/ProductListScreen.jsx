import React, { useContext } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import { CartContext } from '../CartContext';

const products = [
  { id: '1', name: 'Pasta (1 kg)', price: 90, image: require('../assets/pasta.png') },
  { id: '2', name: 'Rice (1 kg)', price: 100, image: require('../assets/rice.png') },
  { id: '3', name: 'Cereal (1 kg)', price: 150, image: require('../assets/cereal.png') },
  { id: '4', name: 'Chips (0.2 kg)', price: 50, image: require('../assets/chips.png') },
];

const ProductListScreen = () => {
  const { addToCart } = useContext(CartContext);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>₹{item.price}</Text>
      <TouchableOpacity style={styles.addButton} onPress={() => addToCart(item)}>
        <Text style={styles.addText}>+ Add</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={products}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      numColumns={2}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10
  },
  card: {
    width: '47%',
    margin: '1.5%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3
  },
  image: {
    width: 80,
    height: 80,
    marginBottom: 10
  },
  name: {
    fontSize: 14,
    marginBottom: 5
  },
  price: {
    color: 'blue',
    marginBottom: 5
  },
  addButton: {
    backgroundColor: '#007bff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4
  },
  addText: {
    color: '#fff'
  }
});

export default ProductListScreen;
