import { View, Text, StyleSheet, Image, TouchableOpacity, ToastAndroid, Modal, Pressable } from "react-native";
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../src/Store/cartSlice';
import { useNavigation } from '@react-navigation/native';

// Import vector icons
import Icon from "react-native-vector-icons/MaterialIcons";

export default function Product({ item }) {
  const [visible, setVisible] = useState(false);
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const onAddToCart = (item) => {
    const itemExist = cartItems.find((cartItem) => cartItem.id === item.id);
    if (itemExist) {
      ToastAndroid.show("Product already in cart", ToastAndroid.SHORT);
    } else {
      dispatch(addToCart(item));
      ToastAndroid.show("Added to cart", ToastAndroid.SHORT);
    }
  };

  const onBuyNow = (item) => {
    dispatch(addToCart(item));
    navigation.navigate("Checkout");
  };

  // Function to render stars
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Icon key={`full-${i}`} name="star" size={18} color="#fbbf24" />);
    }
    if (halfStar) {
      stars.push(<Icon key="half" name="star-half" size={18} color="#fbbf24" />);
    }
    while (stars.length < 5) {
      stars.push(<Icon key={`empty-${stars.length}`} name="star-border" size={18} color="#fbbf24" />);
    }
    return stars;
  };

  return (
    <View style={styles.card}>
      <Image
        style={styles.image}
        source={{ uri: item.image }}
        resizeMode="contain"
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>

        {/* Rating Section */}
        <View style={styles.ratingRow}>
          <View style={styles.starContainer}>
            {renderStars(item.rating.rate)}
          </View>
          <Text style={styles.ratingCount}>({item.rating.count} reviews)</Text>
        </View>

        <TouchableOpacity onPress={() => setVisible(true)}>
          <Text style={styles.linkText}>See Description</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.cartButton} onPress={() => onAddToCart(item)}>
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyButton} onPress={() => onBuyNow(item)}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      {/* Modal */}
      <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeading}>Description</Text>
            <Text style={styles.modalText}>{item.description}</Text>

            <Pressable style={styles.closeButton} onPress={() => setVisible(false)}>
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    margin: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  info: {
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
    color: "#333",
  },
  category: {
    fontSize: 14,
    color: "#888",
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2a9d8f",
    marginBottom: 5,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  starContainer: {
    flexDirection: "row",
    marginRight: 6,
  },
  ratingCount: {
    fontSize: 14,
    color: "#555",
  },
  linkText: {
    fontSize: 14,
    color: "#1d4ed8",
    marginTop: 8,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  cartButton: {
    flex: 1,
    backgroundColor: "#f4a261",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 8,
  },
  cartText: {
    color: "#fff",
    fontWeight: "600",
  },
  buyButton: {
    flex: 1,
    backgroundColor: "#e76f51",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginLeft: 8,
  },
  buyText: {
    color: "#fff",
    fontWeight: "600",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  modalHeading: {
    fontWeight: "bold",
    fontSize: 20,
    marginBottom: 15,
    color: "#333",
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
    color: "#444",
  },
  closeButton: {
    backgroundColor: "#e76f51",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  closeText: {
    color: "#fff",
    fontWeight: "600",
  },
});
