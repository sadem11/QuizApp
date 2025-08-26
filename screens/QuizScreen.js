import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { questions } from "../data/questions";
import OptionButton from "../components/OptionButton";

export default function QuizScreen({ goToScreen, selectedCategory, score, setScore }) {
  const filteredCards = questions.filter((q) => q.category === selectedCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  // Safety: if no questions available
  if (filteredCards.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.question}>No questions available for this category.</Text>
        <Text style={styles.progress}>Please choose another category.</Text>
      </View>
    );
  }

  const currentCard = filteredCards[currentIndex];

  const handleAnswer = (option) => {
    setSelectedOption(option);

    let newScore = score;
    if (option === currentCard.answer) {
      newScore += 20;
      setScore(newScore);
    }

    setTimeout(() => {
      setSelectedOption(null);
      if (currentIndex + 1 < filteredCards.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        goToScreen(newScore === 100 ? "win" : "lose");
      }
    }, 800);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{currentCard?.question}</Text>
      {currentCard?.options.map((option) => {
        let status = null;
        if (selectedOption) {
          if (option === currentCard.answer) status = "correct";
          else if (option === selectedOption) status = "wrong";
          else status = "disabled";
        }
        return (
          <OptionButton
            key={option}
            option={option}
            status={status}
            onPress={() => handleAnswer(option)}
          />
        );
      })}
      <Text style={styles.progress}>Score: {score}</Text>
      <Text style={styles.progress}>
        Question: {currentIndex + 1} / {filteredCards.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f5f5f5", padding: 20 },
  question: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  progress: { marginTop: 15, fontSize: 18, color: "#333" },
});
