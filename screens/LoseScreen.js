// screens/LoseScreen.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ActionButton from "../components/ActionButton";

export default function LoseScreen({ goToScreen, score, setScore, selectedCategory }) {
  const retrySameCategory = () => {
    setScore(0); // reset score
    goToScreen("quiz"); // start quiz again
  };

  const tryAnotherCategory = () => {
    setScore(0); // reset score
    goToScreen("category");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>😢 You Lose 😢</Text>
      <Text style={styles.subtitle}>Your Score: {score}</Text>
      <ActionButton title="Try Another Category" onPress={tryAnotherCategory} />
      <ActionButton title="Retry Same Category" onPress={retrySameCategory} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  subtitle: { fontSize: 18, marginBottom: 20, textAlign: "center" },
});
