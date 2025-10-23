import { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Button,
  Modal,
  ImageBackground,
  TextInput,
} from "react-native";
import AppLogoImage from "./src/components/AppLogoImage";
import Welcome from "./src/components/WelcomeText";

export default function App() {
  return (
    <View style={styles.container}>
      <AppLogoImage />
      <Welcome />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    fontSize: 500,
    justifyContent: "center",
    alignItems: "center",
  },
});
