import { useState, useEffect } from "react";

function Question({
  question,
  current,
  total,
  onNext,
  onPrev,
  onSkip,
  onSubmit,
  onAnswer,
  answers
}) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(answers[question.id] || null);
  }, [question.id, answers]);

  const handleSelect = (value) => {
    setSelected(value);
    onAnswer(value);
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f7fa"
    }}>
      
      <h3>{current + 1}/{total}</h3>
      <h2>{question.text}</h2>

      {/* Rating */}
      {question.type === "rating" && (
        <div>
          {[...Array(question.scale)].map((_, i) => {
            const value = i + 1;
            const isSelected = selected === value;

            return (
              <button
                key={i}
                onClick={() => handleSelect(value)}
                style={{
                  margin: "5px",
                  padding: "10px 15px",
                  borderRadius: "6px",
                  border: isSelected ? "2px solid #4CAF50" : "1px solid #ccc",
                  backgroundColor: isSelected ? "#4CAF50" : "white",
                  color: isSelected ? "white" : "black",
                  cursor: "pointer",
                  transition: "0.2s",
                  transform: isSelected ? "scale(1.1)" : "scale(1)"
                }}
              >
                {value}
              </button>
            );
          })}
        </div>
      )}

      {/* Text */}
      {question.type === "text" && (
        <input
          type="text"
          placeholder="Type your answer..."
          value={answers[question.id] || ""}
          onChange={(e) => onAnswer(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />
      )}

      {/* Buttons */}
      <div style={{ marginTop: "30px" }}>
        {current > 0 && (
          <button onClick={onPrev} style={{ marginRight: "10px", background: "#6c757d", color: "white", padding: "8px" }}>
            Previous
          </button>
        )}

        <button onClick={onSkip} style={{ marginRight: "10px", background: "#ffc107", padding: "8px" }}>
          Skip
        </button>

        {current === total - 1 ? (
          <button onClick={onSubmit} style={{ background: "#28a745", color: "white", padding: "8px" }}>
            Submit
          </button>
        ) : (
          <button onClick={onNext} style={{ background: "#007bff", color: "white", padding: "8px" }}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default Question;