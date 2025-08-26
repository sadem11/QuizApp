import React, { useState } from "react";
import IntroScreen from "./screens/IntroScreen";
import CategoryScreen from "./screens/CategoryScreen";
import QuizScreen from "./screens/QuizScreen";
import WinScreen from "./screens/WinScreen";
import LoseScreen from "./screens/LoseScreen";

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [score, setScore] = useState(0);

  const goToScreen = (screenName) => setScreen(screenName);

  // Reset score when starting a new quiz
  const startQuiz = (category) => {
    setSelectedCategory(category);
    setScore(0); // reset score
    goToScreen("quiz");
  };

  return (
    <>
      {screen === "intro" && <IntroScreen goToScreen={goToScreen} />}
      {screen === "category" && (
        <CategoryScreen
          goToScreen={startQuiz} // pass the startQuiz function
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      )}
      {screen === "quiz" && (
        <QuizScreen
          goToScreen={goToScreen}
          selectedCategory={selectedCategory}
          score={score}
          setScore={setScore}
        />
      )}
      {screen === "win" && (
  <WinScreen
    goToScreen={goToScreen}
    score={score}
    setScore={setScore}
    selectedCategory={selectedCategory}
  />
)}
{screen === "lose" && (
  <LoseScreen
    goToScreen={goToScreen}
    score={score}
    setScore={setScore}
    selectedCategory={selectedCategory}
  />
)}
    </>
  );
}
