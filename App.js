import React from "react";
import AppNavigator from "./navigation/AppNavigator";
import { CartProvider } from "./context/CartContext";
import { ModeProvider } from "./context/ModeContext";

export default function App() {
  return (
    <ModeProvider>
      <CartProvider>
        <AppNavigator />
      </CartProvider>
    </ModeProvider>
  );
}
