import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart, decreaseQuantity, increaseQuantity } from '../Store/cartSlice';

export default function CartScreen({ navigation }) {
    const cartItems = useSelector(state => state.cart.items);
    const theme = useSelector(state => state.common.theme); // 🎨 theme from Redux
    const dispatch = useDispatch();

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            {cartItems.length === 0 ? (
                <>
                    <Text style={[styles.emptyText, { color: theme.text }]}>Your cart is empty</Text>
                    <TouchableOpacity
                        style={[styles.clearBtn, { backgroundColor: theme.primary }]}
                        onPress={() => navigation.navigate("Home")}
                    >
                        <Text style={styles.clearText}>Shop Now</Text>
                    </TouchableOpacity>
                </>
            ) : (
                <>
                    <FlatList
                        data={cartItems}
                        keyExtractor={item => item.id.toString()}
                        renderItem={({ item }) => (
                            <View style={[styles.item, { backgroundColor: theme.card }]}>
                                <Image source={{ uri: item.image }} style={styles.image} />
                                <View style={styles.details}>
                                    <Text style={[styles.itemTitle, { color: theme.text }]} numberOfLines={1}>
                                        {item.title}
                                    </Text>
                                    <Text style={[styles.price, { color: theme.text }]}>
                                        ₹{item.price}
                                    </Text>
                                    <View style={styles.updateBtnContainer}>
                                        <TouchableOpacity
                                            style={styles.updateBtn}
                                            onPress={() => dispatch(decreaseQuantity(item.id))}
                                        >
                                            <Text style={[styles.updateBtnText, { color: theme.text }]}>-</Text>
                                        </TouchableOpacity>
                                        <Text style={[styles.updateBtnText, { color: theme.text }]}>{item.quantity}</Text>
                                        <TouchableOpacity
                                            style={styles.updateBtn}
                                            onPress={() => dispatch(increaseQuantity(item.id))}
                                        >
                                            <Text style={[styles.updateBtnText, { color: theme.text }]}>+</Text>
                                        </TouchableOpacity>
                                    </View>
                                    <Text style={[styles.totalPrice, { color: theme.text }]}>
                                        Total: ₹{(item.price * item.quantity).toFixed(2)}
                                    </Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.removeBtn}
                                    onPress={() => dispatch(removeFromCart(item.id))}
                                >
                                    <Text style={styles.removeText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    />

                    <View style={styles.ButtonContainer}>
                        <TouchableOpacity
                            style={[styles.clearBtn, { backgroundColor: theme.primary }]}
                            onPress={() => dispatch(clearCart())}
                        >
                            <Text style={styles.clearText}>Clear Cart</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.buyButton, { backgroundColor: theme.primary }]}
                            onPress={() => navigation.navigate("Checkout")}
                        >
                            <Text style={styles.buyText}>Checkout</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    emptyText: { textAlign: 'center', fontSize: 16 },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginVertical: 8,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: { width: 60, height: 60, borderRadius: 8, marginRight: 10 },
    details: { flex: 1 },
    itemTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
    price: { fontSize: 14 },
    totalPrice: { fontSize: 14, fontWeight: 'bold', marginTop: 4 },
    removeBtn: {
        backgroundColor: 'red',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    removeText: { color: 'white', fontSize: 12 },
    clearBtn: {
        marginTop: 20,
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    clearText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    ButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    buyButton: {
        marginTop: 20,
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    buyText: {
        color: "#fff",
        fontWeight: "600",
    },
    updateBtnContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: "35%",
    },
    updateBtn: {},
    updateBtnText: {
        fontWeight: "400",
        fontSize: 18
    }
});
