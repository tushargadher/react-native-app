import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { supabase } from './src/lib/supabase';
import { Provider } from 'react-redux';
import store from './src/Store/store';
import { useSelector } from 'react-redux';
import HomeScreen from './src/Screens/Home';
import LoginScreen from './src/Screens/Login';
import SignupScreen from './src/Screens/SignUp';
import ProfileScreen from './src/Screens/Profile';
import CartScreen from './src/Screens/Cart';
import CheckoutScreen from './src/Screens/Checkout';
import NewProduct from './src/Screens/NewProduct';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

const Stack = createNativeStackNavigator();
function CartIcon({ navigation }) {
  const cartItems = useSelector(state => state.cart.items);

  return (
    <View>
      <AntDesign
        name="shoppingcart"
        color="#007AFF"
        size={24}
        onPress={() => navigation.navigate("Cart")}
      />
      {cartItems.length > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cartItems.length}</Text>
        </View>
      )}
    </View>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
    // Listen for login/logout changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, [])
  if (loading) return null;
  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f8f8" />
        <Stack.Navigator>
          {
            session ?
              (
                <>
                  <Stack.Screen name="Home"
                    component={HomeScreen}
                    options={({ navigation }) => (
                      {
                        headerRight: () => (
                          <View style={{ flexDirection: "row", gap: 15 }}>
                            <AntDesign
                              name="user"
                              color="#007AFF"
                              size={24}
                              onPress={() => navigation.navigate("Profile")}
                            />
                            <CartIcon navigation={navigation} />
                          </View>
                        ),
                        headerTitle: "Ecommerce App"
                      })
                    }
                  />
                  <Stack.Screen name="Profile" component={ProfileScreen} />
                  <Stack.Screen name="Cart" component={CartScreen} />
                  <Stack.Screen name="Checkout" component={CheckoutScreen} />
                  <Stack.Screen name="AddNewProduct" component={NewProduct} options={{ headerTitle: "Add Product" }} />
                </>
              ) :
              (
                <>
                  <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                  <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
                </>
              )
          }
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -8,
    top: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  }
});