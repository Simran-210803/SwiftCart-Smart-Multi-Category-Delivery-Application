import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import * as Location from "expo-location";

export default function AddressScreen({ navigation }) {
  const [address, setAddress] = useState("");

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    const coords = `Lat: ${loc.coords.latitude}, Lng: ${loc.coords.longitude}`;
    setAddress(coords);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Address 📍</Text>

      <TouchableOpacity style={styles.locBtn} onPress={getLocation}>
        <Text style={styles.locText}>Use Current Location</Text>
      </TouchableOpacity>

      <TextInput
        placeholder="Enter address manually"
        value={address}
        onChangeText={setAddress}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Payment", { address })}
      >
        <Text style={styles.buttonText}>Continue</Text>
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
  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#ff3d00",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  locBtn: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  locText: {
    textAlign: "center",
    fontWeight: "600",
  },
});
