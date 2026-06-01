import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { CartContext } from "../context/CartContext";
import { Ionicons } from "@expo/vector-icons";

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Cart 🛒</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{ paddingBottom: 100 }}
            renderItem={({ item, index }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />

                <View style={styles.details}>
                  {/* 🔥 UPDATED NAME WITH SIZE */}
                  <Text style={styles.name}>
                    {item.name} {item.size ? `(${item.size})` : ""}
                  </Text>

                  <Text style={styles.price}>₹{item.price}</Text>
                </View>

                <TouchableOpacity onPress={() => removeFromCart(index)}>
                  <Ionicons name="trash" size={22} color="red" />
                </TouchableOpacity>
              </View>
            )}
          />

          {/* 🔥 FOOTER */}
          <View style={styles.footer}>
            <View>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.total}>₹{total}</Text>
            </View>

            {/* 🔥 CHECKOUT NAVIGATION ADDED */}
            <TouchableOpacity
              style={styles.checkoutBtn}
              onPress={() => navigation.navigate("Address")}
            >
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 40,
    marginLeft: 15,
  },

  empty: {
    marginTop: 30,
    textAlign: "center",
    color: "gray",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginHorizontal: 15,
    marginVertical: 6,
    alignItems: "center",
  },

  image: {
    width: 60,
    height: 60,
    marginRight: 10,
  },

  details: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    color: "green",
    marginTop: 4,
  },

  /* 🔥 FOOTER */
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 10,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },

  totalLabel: {
    fontSize: 12,
    color: "gray",
  },

  total: {
    fontSize: 20,
    fontWeight: "bold",
  },

  checkoutBtn: {
    backgroundColor: "#ff3d00",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
