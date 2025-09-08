import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import Header from '../components/Header';
import Ionicons from 'react-native-vector-icons/Ionicons';

const schools = [
  {
    id: '1',
    name: 'Indus Public School',
    description: 'A premier school offering holistic education and extracurricular activities.',
    image: 'https://images.unsplash.com/photo-1606312618770-6769f77a1096?auto=format&fit=crop&w=800&q=60',
    screen: 'IndusPublicSchool',
  },
  {
    id: '2',
    name: 'Green Valley School',
    description: 'Known for academic excellence and top-class infrastructure.',
    image: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=800&q=60',
    screen: 'GreenValleySchool',
  },
  {
    id: '3',
    name: 'Sunshine Academy',
    description: 'Encouraging creativity, leadership, and modern learning techniques.',
    image: 'https://images.unsplash.com/photo-1603912406055-c8dfb9f88edb?auto=format&fit=crop&w=800&q=60',
    screen: 'SunshineAcademy',
  },
  {
    id: '4',
    name: 'Blue Ridge School',
    description: 'Empowering students for future success through quality education.',
    image: 'https://images.unsplash.com/photo-1596496052123-6b7a3c4510b3?auto=format&fit=crop&w=800&q=60',
    screen: 'BlueRidgeSchool',
  },
];

const SchoolsCategory = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchools = schools.filter((school) =>
    school.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigation.navigate(item.screen)}>
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.cardContent}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Header />
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={22} color="#777" style={styles.searchIcon} />
          <TextInput
            placeholder="Search School..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>

        <FlatList
          data={filteredSchools}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 8,
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 12,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 42,
    fontSize: 16,
    color: '#333',
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 20,
  },
});

export default SchoolsCategory;
