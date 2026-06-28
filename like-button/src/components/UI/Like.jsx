import React, { useState } from "react";

const Like = () => {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow(!show);
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f4f4",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "35px",
            marginBottom: "20px",
            color: show ? "#e63946" : "#333",
          }}
        >
          {show ? "Liked ❤️" : "Unlike 🖤"}
        </h1>

        <button
          onClick={handleClick}
          style={{
            padding: "12px 28px",
            backgroundColor: show ? "#e63946" : "#1d4ed8",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            transition: "0.3s",
          }}
        >
          {show ? "Unlike" : "Like"}
        </button>
      </div>
    </div>
  );
};

export default Like;
