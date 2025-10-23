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
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./src/redux/Store";
import { decrement, increment, reset } from "./src/redux/slices/counterSlice";
import ReduxMain from "./src/ReduxMain";

export default function App() {
  return (
    <View style={styles.container}>
      <Provider store={store}>
        <AppLogoImage />
        <Welcome />
        <ReduxMain />
      </Provider>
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
