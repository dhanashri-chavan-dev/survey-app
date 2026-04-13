function Welcome({ onStart }) {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f7fa"
    }}>
      <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
        Welcome to Our Store 🙌
      </h1>

      <p style={{ color: "#555" }}>
        Please take a moment to give your feedback
      </p>

      <button
        onClick={onStart}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          fontSize: "16px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Start Survey
      </button>
    </div>
  );
}

export default Welcome;