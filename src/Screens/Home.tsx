import React, { useEffect, useState, useRef } from 'react';
import { View, FlatList, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Product from '../../Component/Product';

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [ratingSort, setRatingSort] = useState('');
  const [priceSort, setPriceSort] = useState('');
  const debounceRef = useRef(null);

  const handleSearch = (value) => {
    setSearch(value);
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      let filtered = [...products];
      if (value.trim() !== '') {
        filtered = filtered.filter((item) =>
          item.title.toLowerCase().includes(value.toLowerCase())
        );
      }
      applySorting(filtered);
    }, 500);
  };

  const applySorting = (list) => {
    let sortedList = [...list];

    if (ratingSort === 'lowToHigh') {
      sortedList.sort((a, b) => a.rating.rate - b.rating.rate);
    } else if (ratingSort === 'highToLow') {
      sortedList.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    if (priceSort === 'lowToHigh') {
      sortedList.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'highToLow') {
      sortedList.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(sortedList);
  };

  useEffect(() => {
    setLoading(true);
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.warn(error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    applySorting(filteredProducts);
  }, [ratingSort, priceSort]);

  return (
    <View style={{ padding: 10 }}>
      <TextInput
        style={styles.input}
        placeholder="Search Product"
        placeholderTextColor="#888"
        autoCapitalize="none"
        value={search}
        onChangeText={handleSearch}
      />

      {/* Two pickers side by side */}
      <View style={styles.row}>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={ratingSort}
            onValueChange={(itemValue) => setRatingSort(itemValue)}
            style={styles.picker}
            dropdownIconColor="#007AFF"
          >
            <Picker.Item label="Sort by Rating" value="" />
            <Picker.Item label="Low to High" value="lowToHigh" />
            <Picker.Item label="High to Low" value="highToLow" />
          </Picker>
        </View>

        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={priceSort}
            onValueChange={(itemValue) => setPriceSort(itemValue)}
            style={styles.picker}
            dropdownIconColor="#007AFF"
          >
            <Picker.Item label="Sort by Price" value="" />
            <Picker.Item label="Low to High" value="lowToHigh" />
            <Picker.Item label="High to Low" value="highToLow" />
          </Picker>
        </View>
      </View>
      {loading ?
        <>
          <ActivityIndicator />
        </>
        :
        <>
          <FlatList
            data={filteredProducts}
            renderItem={({ item }) => <Product item={item} />}
            keyExtractor={(item) => item.id.toString()}
            ItemSeparatorComponent={<View style={{ height: 10 }} />}
          />
        </>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  pickerContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: 1,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
    color: '#333',
  },
});
