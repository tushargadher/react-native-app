import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, ActivityIndicator } from "react-native";
import { useSelector } from "react-redux";

export default function NewProduct() {
    const darkMode = useSelector(state => state.theme.darkMode);

    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [image, setImage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAddProduct = async () => {
        if (!title || !price || !description || !category || !image) {
            Alert.alert("Validation Error", "Please fill in all fields");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("https://fakestoreapi.com/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    id: Date.now(),
                    title,
                    price: parseFloat(price),
                    description,
                    category,
                    image
                })
            });

            const data = await response.json();
            console.log("Product added:", data);
            Alert.alert("Success", "Product added successfully!");

            // Reset form
            setTitle("");
            setPrice("");
            setDescription("");
            setCategory("");
            setImage("");
        } catch (error) {
            console.error(error);
            Alert.alert("Error", "Something went wrong while adding the product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={[styles.container, darkMode ? styles.containerDark : styles.containerLight]}>
            <Text style={[styles.label, darkMode ? styles.textDark : styles.textLight]}>Title</Text>
            <TextInput
                style={[styles.input, darkMode ? styles.inputDark : styles.inputLight]}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter product title "
                placeholderTextColor={darkMode ? "#aaa" : "#666"}
            />

            <Text style={[styles.label, darkMode ? styles.textDark : styles.textLight]}>Price</Text>
            <TextInput
                style={[styles.input, darkMode ? styles.inputDark : styles.inputLight]}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                placeholder="Enter product price"
                placeholderTextColor={darkMode ? "#aaa" : "#666"}
            />

            <Text style={[styles.label, darkMode ? styles.textDark : styles.textLight]}>Description</Text>
            <TextInput
                style={[styles.input, { height: 80 }, darkMode ? styles.inputDark : styles.inputLight]}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter product description"
                placeholderTextColor={darkMode ? "#aaa" : "#666"}
                multiline
            />

            <Text style={[styles.label, darkMode ? styles.textDark : styles.textLight]}>Category</Text>
            <TextInput
                style={[styles.input, darkMode ? styles.inputDark : styles.inputLight]}
                value={category}
                onChangeText={setCategory}
                placeholder="Enter product category"
                placeholderTextColor={darkMode ? "#aaa" : "#666"}
            />

            <Text style={[styles.label, darkMode ? styles.textDark : styles.textLight]}>Image URL</Text>
            <TextInput
                style={[styles.input, darkMode ? styles.inputDark : styles.inputLight]}
                value={image}
                onChangeText={setImage}
                placeholder="Enter product image URL"
                placeholderTextColor={darkMode ? "#aaa" : "#666"}
            />

            {loading ? (
                <ActivityIndicator size="large" color={darkMode ? "#fff" : "#007AFF"} style={{ marginTop: 20 }} />
            ) : (
                <Button title="Add Product" onPress={handleAddProduct} color={darkMode ? "#4a90e2" : "#007AFF"} />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
    },
    containerLight: {
        backgroundColor: "#fff",
    },
    containerDark: {
        backgroundColor: "#121212",
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        marginTop: 15,
        fontWeight: "bold",
    },
    textLight: {
        color: "#000",
    },
    textDark: {
        color: "#fff",
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        fontSize: 16,
        marginBottom: 10,
    },
    inputLight: {
        borderColor: "#ccc",
        backgroundColor: "#fff",
        color: "#000",
    },
    inputDark: {
        borderColor: "#444",
        backgroundColor: "#1e1e1e",
        color: "#fff",
    },
});
