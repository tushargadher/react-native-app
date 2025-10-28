import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";
import RNPrint from "react-native-print";

export default function OrderDetailsScreen() {
    const theme = useSelector((state) => state.common.theme);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const userData = await AsyncStorage.getItem("user");
                const user = userData ? JSON.parse(userData) : null;

                if (!user) {
                    setOrders([]);
                    setLoading(false);
                    return;
                }

                const storedOrders = await AsyncStorage.getItem("orders");
                const allOrders = storedOrders ? JSON.parse(storedOrders) : [];

                // Filter orders by logged-in user
                const userOrders = allOrders.filter((o) => o.userId === user.id);

                setOrders(userOrders.reverse()); // latest order first
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const generatePDF = async (order) => {
        try {
            // Create HTML content for PDF
            const itemsHTML = order.items
                .map(
                    (item) =>
                        `
                <tr>
                    <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.title}</td>
                    <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">$${item.price.toFixed(2)}</td>
                    <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">${item.quantity}</td>
                    <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
            `
                )
                .join("");

            const htmlContent = `
                <html>
                    <head>
                        <meta charset="utf-8" />
                        <title>Order Receipt</title>
                        <style>
                            body {
                                font-family: Arial, sans-serif;
                                padding: 20px;
                                background-color: #f5f5f5;
                            }
                            .container {
                                max-width: 800px;
                                margin: 0 auto;
                                background-color: white;
                                padding: 30px;
                                border-radius: 8px;
                                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                            }
                            .header {
                                text-align: center;
                                margin-bottom: 30px;
                                border-bottom: 2px solid #333;
                                padding-bottom: 10px;
                            }
                            .header h1 {
                                margin: 0;
                                color: #333;
                            }
                            .order-info {
                                margin-bottom: 20px;
                            }
                            .order-info p {
                                margin: 5px 0;
                                color: #555;
                            }
                            .order-info label {
                                font-weight: bold;
                                color: #333;
                            }
                            table {
                                width: 100%;
                                border-collapse: collapse;
                                margin-bottom: 20px;
                            }
                            th {
                                background-color: #f0f0f0;
                                padding: 10px;
                                text-align: left;
                                border-bottom: 2px solid #333;
                                font-weight: bold;
                            }
                            td {
                                padding: 8px;
                            }
                            .total-row {
                                font-weight: bold;
                                font-size: 18px;
                                background-color: #f0f0f0;
                            }
                            .footer {
                                text-align: center;
                                margin-top: 30px;
                                color: #999;
                                font-size: 12px;
                            }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <div class="header">
                                <h1>Order Receipt</h1>
                            </div>
                            <div class="order-info">
                                <p><label>Order ID:</label> ${order.id}</p>
                                <p><label>Date:</label> ${new Date(order.date).toLocaleString()}</p>
                            </div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th style="text-align: right;">Price</th>
                                        <th style="text-align: right;">Qty</th>
                                        <th style="text-align: right;">Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${itemsHTML}
                                </tbody>
                                <tfoot>
                                    <tr class="total-row">
                                        <td colspan="3" style="text-align: right;">Total:</td>
                                        <td style="text-align: right;">$${order.total.toFixed(2)}</td>
                                    </tr>
                                </tfoot>
                            </table>
                            <div class="footer">
                                <p>Thank you for your order!</p>
                                <p>This is an automatically generated receipt</p>
                            </div>
                        </div>
                    </body>
                </html>
            `;

            // Use react-native-print to generate PDF
            await RNPrint.print({
                html: htmlContent,
                fileName: `Order_${order.id}`,
                base64: false,
            });

            Alert.alert("Success", "PDF generated and ready to print or save!");
        } catch (error) {
            console.error("Error generating PDF:", error);
            Alert.alert("Error", "Failed to generate PDF. Please try again.");
        }
    };

    if (loading) {
        return (
            <View style={[styles.center, { backgroundColor: theme.background }]}>
                <Text style={{ color: theme.text }}>Loading orders...</Text>
            </View>
        );
    }

    if (orders.length === 0) {
        return (
            <View style={[styles.center, { backgroundColor: theme.background }]}>
                <Text style={{ color: theme.text }}>No orders found</Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <FlatList
                data={orders}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.orderCard, { backgroundColor: theme.card }]}>
                        <View style={styles.orderHeader}>
                            <Text style={[styles.orderId, { color: theme.primary }]}>
                                Order ID: {item.id}
                            </Text>
                            <TouchableOpacity
                                style={[styles.printButton, { backgroundColor: theme.primary }]}
                                onPress={() => generatePDF(item)}
                            >
                                <Text style={styles.printButtonText}>Print</Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={{ color: theme.text }}>
                            Date: {new Date(item.date).toLocaleString()}
                        </Text>
                        <Text style={{ color: theme.text, marginBottom: 6 }}>
                            Total: ${item.total.toFixed(2)}
                        </Text>

                        {/* List of items inside order */}
                        {item.items.map((orderItem, idx) => (
                            <View key={idx} style={styles.itemRow}>
                                <Image
                                    source={{ uri: orderItem.image }}
                                    style={styles.itemImage}
                                    resizeMode="contain"
                                />
                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.itemTitle, { color: theme.text }]}>
                                        {orderItem.title}
                                    </Text>
                                    <Text style={{ color: theme.primary }}>
                                        ${orderItem.price.toFixed(2)} × {orderItem.quantity}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 12 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    orderCard: {
        padding: 12,
        marginBottom: 16,
        borderRadius: 10,
        elevation: 3,
    },
    orderHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    orderId: { fontSize: 16, fontWeight: "bold" },
    printButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    printButtonText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600",
    },
    itemRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    itemImage: { width: 50, height: 50, marginRight: 10, borderRadius: 6 },
    itemTitle: { fontSize: 14, fontWeight: "600" },
});