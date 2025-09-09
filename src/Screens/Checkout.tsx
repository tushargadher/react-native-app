import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Alert, ToastAndroid } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../Store/cartSlice";
import Toast from "react-native-toast-message";

export default function CheckoutScreen({ navigation }) {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };
    const handlePlaceOrder = () => {
        // Alert.alert("Your order has been placed!");
        // ToastAndroid.show("Your order has been placed!", ToastAndroid.SHORT);
        Toast.show({
            type: "success",
            text1: "Your order has been placed!",
            visibilityTime: 2000,
        });
        setTimeout(() => {
            dispatch(clearCart());
            navigation.navigate("Home")
        },2500)
    }
    return (
        <View style={styles.container}>
            {cartItems.length === 0 ? (
                <Text style={styles.emptyText}>Your cart is empty</Text>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={styles.itemCard}>
                                <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
                                <View style={styles.itemInfo}>
                                    <Text style={styles.title}>{item.title}</Text>
                                    <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.removeBtn}
                                    onPress={() => handleRemove(item.id)}
                                >
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    />

                    <View style={styles.footer}>
                        <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
                        <TouchableOpacity
                            style={styles.paymentBtn}
                            // onPress={() => navigation.navigate("Payment")}
                            onPress={() => handlePlaceOrder()}
                        >
                            <Text style={styles.paymentText}>Place Order</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
            <Toast />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#fff",
    },
    heading: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 18,
        color: "gray",
        textAlign: "center",
        marginTop: 50,
    },
    itemCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        marginBottom: 10,
        backgroundColor: "#f9f9f9",
        borderRadius: 10,
        elevation: 2,
    },
    image: {
        width: 70,
        height: 70,
        marginRight: 10,
    },
    itemInfo: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
    },
    price: {
        fontSize: 14,
        color: "green",
        marginTop: 5,
    },
    removeBtn: {
        padding: 6,
        backgroundColor: "#ff6666",
        borderRadius: 6,
    },
    removeText: {
        color: "#fff",
        fontWeight: "bold",
    },
    footer: {
        paddingVertical: 20,
        borderTopWidth: 1,
        borderTopColor: "#ddd",
    },
    total: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    paymentBtn: {
        backgroundColor: "#007bff",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },
    paymentText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
