import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { CartContext } from "../context/CartContext";

export default function ProductDetails({ route }) {
  const { item } = route.params;
  const { addToCart } = useContext(CartContext);

  let eta = "";
  let desc = "";

  if (item.type === "grocery") {
    eta = "⚡ Delivered in 10–15 mins";
    desc = `Fresh ${item.name} sourced daily.`;
  } else if (item.type === "food") {
    eta = "🍔 Delivered in 30–45 mins";
    desc = `Delicious ${item.name}.`;
  } else {
    eta = "📦 Delivered in 2–3 days";
    desc = `${item.name} premium quality.`;
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.eta}>{eta}</Text>
        <Text style={styles.desc}>{desc}</Text>

        {item.variants ? (
          item.variants.map((v) => (
            <View key={v.id} style={{ marginVertical: 10 }}>
              <Text>{v.size}</Text>
              <Text style={styles.price}>₹{v.price}</Text>

              {v.stock === 0 ? (
                <Text style={{ color: "red" }}>Out of Stock</Text>
              ) : (
                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    addToCart({
                      name: item.name,
                      price: v.price,
                      image: item.image,
                      size: v.size,
                    })
                  }
                >
                  <Text style={styles.buttonText}>Add {v.size}</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        ) : (
          <TouchableOpacity
            style={styles.button}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.buttonText}>Add to Cart 🛒</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  image: {
    width: "100%",
    height: 250,
    resizeMode: "contain",
    backgroundColor: "#f5f5f5",
  },

  details: {
    padding: 12,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
  },

  price: {
    fontSize: 20,
    color: "green",
    marginVertical: 10,
  },

  eta: {
    color: "#ff3d00",
    marginBottom: 10,
    fontWeight: "600",
  },

  desc: {
    color: "gray",
    lineHeight: 20,
  },

  button: {
    backgroundColor: "#ff3d00",
    paddingVertical: 10, // ⬅️ smaller height
    paddingHorizontal: 16, // ⬅️ tighter width
    borderRadius: 8,
    alignSelf: "flex-start", // ⬅️ NOT full width anymore
    marginTop: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14, // ⬅️ slightly smaller
  },
});
