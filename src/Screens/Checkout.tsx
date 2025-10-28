import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../Store/cartSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

export default function CheckoutScreen({ navigation }) {
    const cartItems = useSelector((state) => state.cart.items);
    const theme = useSelector((state) => state.common.theme);
    const dispatch = useDispatch();

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };
    const handlePlaceOrder = async () => {
        try {
            const userData = await AsyncStorage.getItem("user");
            const user = userData ? JSON.parse(userData) : null;

            if (!user) {
                Toast.show({
                    type: "error",
                    text1: "User not found, please login again",
                    visibilityTime: 2000,
                });
                return;
            }

            const order = {
                id: Date.now().toString(),
                userId: user.id,
                items: cartItems,
                total,
                date: new Date().toISOString(),
            };

            const existingOrders = await AsyncStorage.getItem("orders");
            const orders = existingOrders ? JSON.parse(existingOrders) : [];

            orders.push(order);

            await AsyncStorage.setItem("orders", JSON.stringify(orders));

            Toast.show({
                type: "success",
                text1: "Your order has been placed!",
                visibilityTime: 2000,
            });

            setTimeout(() => {
                dispatch(clearCart());
                navigation.navigate("OrderDetails");
            }, 2500);
        } catch (error) {
            console.error("Error placing order:", error);
            Toast.show({
                type: "error",
                text1: "Something went wrong!",
                visibilityTime: 2000,
            });
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {cartItems.length === 0 ? (
                <Text style={[styles.emptyText, { color: theme.text }]}>Your cart is empty</Text>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <View style={[styles.itemCard, { backgroundColor: theme.card }]}>
                                <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />

                                <View style={styles.itemInfo}>
                                    <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
                                    <Text style={[styles.price, { color: theme.primary }]}>
                                        ${item.price.toFixed(2)} × {item.quantity}
                                    </Text>
                                    <Text style={[styles.subtotal, { color: theme.text }]}>
                                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                    </Text>
                                </View>

                                <TouchableOpacity
                                    style={[styles.removeBtn, { backgroundColor: "red" }]}
                                    onPress={() => handleRemove(item.id)}
                                >
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    />

                    <View style={styles.footer}>
                        <Text style={[styles.total, { color: theme.text }]}>
                            Total: ${total.toFixed(2)}
                        </Text>
                        <TouchableOpacity
                            style={[styles.paymentBtn, { backgroundColor: theme.primary }]}
                            onPress={handlePlaceOrder}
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
    },
    emptyText: {
        fontSize: 18,
        textAlign: "center",
        marginTop: 50,
    },
    itemCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        marginBottom: 10,
        borderRadius: 10,
        elevation: 2,
    },
    image: { width: 70, height: 70, marginRight: 10 },
    itemInfo: { flex: 1 },
    title: { fontSize: 16, fontWeight: "600" },
    price: { fontSize: 14, marginTop: 5 },
    subtotal: { fontSize: 13, marginTop: 3, fontStyle: "italic" },
    removeBtn: { padding: 6, borderRadius: 6, marginLeft: 6 },
    removeText: { color: "#fff", fontWeight: "bold" },
    footer: { paddingVertical: 20, borderTopWidth: 1, borderTopColor: "#ddd" },
    total: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
    paymentBtn: { padding: 14, borderRadius: 10, alignItems: "center" },
    paymentText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
