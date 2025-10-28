import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, PermissionsAndroid, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../lib/supabase';
import Geolocation from "react-native-geolocation-service";

export default function ProfileScreen({ navigation }) {
    const [user, setUser] = useState(null);
    const [location, setLocation] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem('user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Error fetching user from storage:", error);
            }
        };
        loadUser();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        await AsyncStorage.removeItem("user");
        navigation.replace("Login");
    };

    const requestPermission = async () => {
        if (Platform.OS === "android") {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: "Location Permission",
                    message: "We need access to your location to show your position.",
                    buttonPositive: "OK"
                }
            );

            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                Alert.alert("Location permission denied");
                return;
            }
        }

        Geolocation.getCurrentPosition(
            (pos) => setLocation(pos.coords),
            (error) => console.error(error),
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };

    if (!user) {
        return (
            <View style={styles.container}>
                <Text style={styles.noUserText}>No user data found.</Text>
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.buttonText}>Logout</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            {/* User Info */}
            <View style={styles.card}>
                <Text style={styles.label}>User Name:</Text>
                <Text style={styles.value}>{user?.name}</Text>

                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{user?.email}</Text>
            </View>

            {/* Location Info */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Location Info</Text>
                {location ? (
                    <>
                        <Text style={styles.label}>Latitude: {location.latitude}</Text>
                        <Text style={styles.label}>Longitude: {location.longitude}</Text>
                    </>
                ) : (
                    <Text style={styles.label}></Text>
                )}
            </View>

            {/* Buttons */}
            <TouchableOpacity style={styles.locationButton} onPress={() => navigation.navigate('OrderDetails')}>
                <Text style={styles.buttonText}>My Order</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.locationButton} onPress={() => navigation.navigate('AddNewProduct')}>
                <Text style={styles.buttonText}>Add New Product</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.locationButton} onPress={requestPermission}>
                <Text style={styles.buttonText}>Get Location Info</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f4f6f9',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        width: '90%',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
        elevation: 4,
    },
    label: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 8,
    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1e3a8a',
        marginBottom: 10,
    },
    locationButton: {
        backgroundColor: '#2563eb', // blue
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 3,
        elevation: 3,
    },
    logoutButton: {
        backgroundColor: '#ef4444', // red
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 3,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    noUserText: {
        fontSize: 16,
        color: '#6b7280',
        marginBottom: 20,
    }
});
