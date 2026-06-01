import React, { useContext, useState } from "react";
import { View, Text, ScrollView, StyleSheet, TextInput } from "react-native";

import DeliveryToggle from "../components/DeliveryToggle";
import ProductCard from "../components/ProductCard";
import { ModeContext } from "../context/ModeContext";

import { groceries } from "../data/groceries";
import { food } from "../data/food";
import { products } from "../data/products";

export default function HomeScreen() {
  const { mode } = useContext(ModeContext);
  const [search, setSearch] = useState("");

  let data = [];
  if (mode === "Grocery") data = groceries;
  if (mode === "Food") data = food;
  if (mode === "Shopping") data = products;

  // SEARCH
  data = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SwiftCart ⚡</Text>

      <TextInput
        placeholder="Search items..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <DeliveryToggle />

      <ScrollView>
        <View style={styles.grid}>
          {data.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  title: { fontSize: 26, fontWeight: "bold", margin: 20 },
  search: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    padding: 10,
    borderRadius: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
});
