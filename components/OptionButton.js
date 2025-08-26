import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function OptionButton({ option, onPress, status }) {
  let bgColor = "#4e91fc"; // default
  if (status === "correct") bgColor = "#4CAF50";
  if (status === "wrong") bgColor = "#f44336";
  if (status === "disabled") bgColor = "#bbb";

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: bgColor }]}
      onPress={onPress}
      disabled={status !== null}
    >
      <Text style={styles.text}>{option}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 5,
    width: "80%",
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
