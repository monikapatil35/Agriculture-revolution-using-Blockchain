import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ethers } from "ethers";
import BackgroundLayout from "./BackgroundLayout";

export default function LandingPage() {
  const navigate = useNavigate();
  const [walletAddress, setWalletAddress] = useState("");

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (err) {
        console.error("User denied connection", err);
      }
    } else {
      alert("Please install MetaMask");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Welcome to AgriBlockchain</h2>

      <button onClick={connectWallet} style={styles.button}>
        {walletAddress
          ? `Connected: ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
          : "Connect Wallet"}
      </button>
      <div style={{
  backgroundImage: `url("/bg-agriculture.jpg")`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: "100vh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}}></div>

      <div style={styles.buttonContainer}>
        <button onClick={() => navigate("/register/farmer")} style={styles.roleButton}>Farmer</button>
        <button onClick={() => navigate("/register/trader")} style={styles.roleButton}>Trader</button>
        <button onClick={() => navigate("/register/consumer")} style={styles.roleButton}>Consumer</button>
        <button onClick={() => navigate("/add-crop")} style={styles.roleButton}>Add Crop</button>
        <button onClick={() => navigate("/crops")}style={styles.roleButton}>View Crops</button>

      </div>
    </div>
  );
}

const styles = {
  
  background: {
    backgroundImage: `url("/bg-agriculture.jpg")`, // ✅ works from public/
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    width: "100vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"},
  container: {
    textAlign: "center",
    padding: "50px",
    backgroundColor: "#f0f4f8", // ✅ Light background
    minHeight: "100vh",          // ✅ Full page height
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    marginBottom: "30px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px", // ✅ space between buttons
    marginTop: "20px",
  },
  roleButton: {
    padding: "10px 18px",
    fontSize: "15px",
    borderRadius: "5px",
    border: "1px solid #888",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    transition: "0.3s",
  }
};
