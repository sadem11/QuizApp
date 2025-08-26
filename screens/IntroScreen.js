import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ActionButton from "../components/ActionButton";

export default function IntroScreen({ goToScreen }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Welcome to FlashMaster!</Text>
      <Text style={styles.subtitle}>Learn quickly with fun quizzes</Text>
      <ActionButton title="Start" onPress={() => goToScreen("category")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  subtitle: { fontSize: 18, marginBottom: 20, textAlign: "center" },
});
