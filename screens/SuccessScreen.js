import React from "react";
import { View, Text } from "react-native";

export default function SuccessScreen({ route }) {
  const { address, method } = route.params || {};

  return (
    <View style={{ padding: 20 }}>
      <Text>Order Placed Successfully 🎉</Text>

      {address && <Text>Address: {address}</Text>}
      {method && <Text>Payment: {method}</Text>}
    </View>
  );
}
