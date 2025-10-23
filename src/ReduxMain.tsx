import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "./redux/slices/counterSlice";
import { AppDispatch, RootState } from "./redux/Store";

const ReduxMain = () => {
  const count = useSelector((state: RootState) => state.counter.value); // Redux state
  const dispatch = useDispatch<AppDispatch>();
  const [customAmount, setCustomAmount] = useState<string>(""); // TextInput value

  return (
    <View style={styles.container}>
      <Text style={styles.countText}>Your Number : {count}</Text>

      <View style={styles.buttonRow}>
        <Button title="Increment" onPress={() => dispatch(increment())} />
        <Button title="Decrement" onPress={() => dispatch(decrement())} />
        <Button title="Reset" onPress={() => dispatch(reset())} />
      </View>

      <TextInput
        value={customAmount}
        onChangeText={setCustomAmount}
        keyboardType="numeric"
        placeholder="Enter amount"
        style={styles.input}
      />
      <Button
        title="Add Amount"
        onPress={() => {
          if (customAmount) {
            dispatch(incrementByAmount(Number(customAmount)));
            setCustomAmount(""); // clear input
          }
        }}
      />
    </View>
  );
};

export default ReduxMain;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  countText: {
    fontSize: 32,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    width: "60%",
    padding: 10,
    marginBottom: 10,
    textAlign: "center",
  },
});
