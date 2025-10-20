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

export default function App() {
  const [text, setText] = useState("");
  console.log("User Type :", text);

  return (
    <View style={styles.container}>
      <TextInput
        style={{
          height: 40,
          width: "80%",
          borderRadius: 4,
          borderWidth: 1,
          borderColor: "grey",
        }}
        placeholder="Enter your name"
        keyboardType="numeric"
        secureTextEntry={true}
        multiline={true}
        editable={true}
        // control the text
        value={text}
        onChangeText={setText}
      ></TextInput>
      <Text>my name is {text}</Text>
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
