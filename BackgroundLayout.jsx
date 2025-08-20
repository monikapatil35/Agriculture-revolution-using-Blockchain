import React from "react";

const BackgroundLayout = ({ children }) => {
  return (
    <div style={{
      backgroundImage: `url("/bg-agriculture.jpg")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "30px"
    }}>
      <div style={{
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        color: "white",
        padding: "30px",
        borderRadius: "10px",
        width: "100%",
        maxWidth: "600px"
      }}>
        {children}
      </div>
    </div>
  );
};

export default BackgroundLayout;
