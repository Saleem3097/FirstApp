import { View, Text } from "react-native";
import React from "react";

const Welcome = () => {
  return (
    <>
      <Text
        style={{
          fontSize: 40,
          fontWeight: "500",
        }}
      >
        Welcome To
      </Text>
      <Text
        style={{
          color: "#E25250",
          fontSize: 40,
          fontWeight: "500",
        }}
      >
        My App
      </Text>
    </>
  );
};

export default Welcome;
