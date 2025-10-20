import { useState } from "react";
import { View, Text, Button } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

export default function App() {
  const [no, setNo] = useState(20);
  const handleIncrease = () => {
    setNo((prevNo) => prevNo + 1);
  };
  const handleDecrease = () => {
    setNo((prevNo) => prevNo - 1);
  };
  return (
    <View
      style={{ backgroundColor: "white", flex: 1, justifyContent: "center" }}
    >
      <View
        style={{
          backgroundColor: "tomato",
          width: scale(300),
          height: verticalScale(600),
          paddingTop: 50,
        }}
      >
        <Button title="Increase" onPress={handleIncrease} />
        <Text style={{ fontSize: 100 }}>{no}</Text>
        <Button title="Decrease" onPress={handleDecrease} />
      </View>
    </View>
  );
}
