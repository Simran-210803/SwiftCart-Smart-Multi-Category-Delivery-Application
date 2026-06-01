import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PaymentScreen({ navigation }) {
  const [selected, setSelected] = useState("COD");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Payment 💳</Text>

      {/* PAYMENT OPTIONS */}
      <TouchableOpacity
        style={[styles.option, selected === "UPI" && styles.active]}
        onPress={() => setSelected("UPI")}
      >
        <Text style={styles.optionText}>UPI</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, selected === "COD" && styles.active]}
        onPress={() => setSelected("COD")}
      >
        <Text style={styles.optionText}>Cash on Delivery</Text>
      </TouchableOpacity>

      {/* PAY BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Success")}
      >
        <Text style={styles.buttonText}>Pay Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  option: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  active: {
    borderWidth: 2,
    borderColor: "#ff3d00",
  },

  optionText: {
    fontSize: 16,
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#ff3d00",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
