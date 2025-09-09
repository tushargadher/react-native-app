import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, ActivityIndicator } from "react-native";

export default function NewProduct() {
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
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.label}>Title</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter product title"
            />

            <Text style={styles.label}>Price</Text>
            <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                placeholder="Enter product price"
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
                style={[styles.input, { height: 80 }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter product description"
                multiline
            />

            <Text style={styles.label}>Category</Text>
            <TextInput
                style={styles.input}
                value={category}
                onChangeText={setCategory}
                placeholder="Enter product category"
            />

            <Text style={styles.label}>Image URL</Text>
            <TextInput
                style={styles.input}
                value={image}
                onChangeText={setImage}
                placeholder="Enter product image URL"
            />

            {loading ? (
                <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
            ) : (
                <Button title="Add Product" onPress={handleAddProduct}  />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: "#fff"
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        marginTop: 15,
        fontWeight: "bold"
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        fontSize: 16
    }
});
