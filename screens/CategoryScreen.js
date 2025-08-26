import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import ActionButton from "../components/ActionButton";
import { questions } from "../data/questions";

export default function CategoryScreen({ goToScreen, selectedCategory, setSelectedCategory }) {
  const categories = [...new Set(questions.map(q => q.category))];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a Category</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedCategory}
          onValueChange={(itemValue) => setSelectedCategory(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Select a category..." value={null} />
          {categories.map((cat) => (
            <Picker.Item key={cat} label={cat} value={cat} />
          ))}
        </Picker>
      </View>
      <ActionButton
        title="Start Quiz"
        onPress={() => {
          if (!selectedCategory) {
            Alert.alert("Please select a category!");
            return;
          }
          goToScreen(selectedCategory); // reset score and go to quiz
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  pickerContainer: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, width: "80%", backgroundColor: "#fff", marginBottom: 20 },
  picker: { width: "100%", height: 50 },
});
