import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ModeContext } from "../context/ModeContext";

export default function DeliveryToggle() {
  const { mode, setMode } = useContext(ModeContext);

  const modes = ["Grocery", "Food", "Shopping"];

  return (
    <View style={styles.container}>
      {modes.map((m) => (
        <TouchableOpacity
          key={m}
          style={[styles.tab, mode === m && styles.active]}
          onPress={() => setMode(m)}
        >
          <Text style={[styles.text, mode === m && styles.activeText]}>
            {m}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", margin: 10 },
  tab: {
    flex: 1,
    padding: 10,
    backgroundColor: "#eee",
    margin: 3,
    borderRadius: 8,
    alignItems: "center",
  },
  active: { backgroundColor: "#ff3d00" },
  text: { fontWeight: "600" },
  activeText: { color: "#fff" },
});
