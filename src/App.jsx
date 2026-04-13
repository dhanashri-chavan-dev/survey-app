import { useState, useEffect } from "react";
import Welcome from "./components/Welcome";
import Question from "./components/Question";
import ThankYou from "./components/ThankYou";
import questions from "./data/questions";

function App() {
  const [step, setStep] = useState("welcome");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [sessionId, setSessionId] = useState(null);

  // Generate session ID
  useEffect(() => {
    const id = Date.now();
    setSessionId(id);
  }, []);

  // Handle answer
  const handleAnswer = (value) => {
    const qId = questions[current].id;

    const updatedAnswers = {
      ...answers,
      [qId]: value,
    };

    setAnswers(updatedAnswers);

    // Save to localStorage with session
    localStorage.setItem(
      "surveyData",
      JSON.stringify({
        sessionId,
        answers: updatedAnswers,
      })
    );
  };

  // Navigation
  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const skip = () => {
    next();
  };

  // Submit
  const submit = () => {
    const confirmSubmit = window.confirm(
      "Are you sure you want to submit?"
    );

    if (confirmSubmit) {
      localStorage.setItem("surveyCompleted", "true");
      setStep("thankyou");
    }
  };

  // Restart after thank you
  const restart = () => {
    setStep("welcome");
    setCurrent(0);
    setAnswers({});
  };

  return (
    <div>
      {/* Welcome Screen */}
      {step === "welcome" && (
        <Welcome onStart={() => setStep("survey")} />
      )}

      {/* Survey Screen */}
      {step === "survey" && (
        <Question
          question={questions[current]}
          current={current}
          total={questions.length}
          onNext={next}
          onPrev={prev}
          onSkip={skip}
          onSubmit={submit}
          onAnswer={handleAnswer}
          answers={answers}
        />
      )}

      {/* Thank You Screen */}
      {step === "thankyou" && (
        <ThankYou onRestart={restart} />
      )}
    </div>
  );
}

export default App;