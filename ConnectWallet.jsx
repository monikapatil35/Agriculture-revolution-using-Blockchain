import React, { useState, useEffect } from "react";
import { ethers } from "ethers";

const ConnectWallet = () => {
  const [walletAddress, setWalletAddress] = useState("");

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setWalletAddress(accounts[0]);
      } catch (err) {
        console.error("User denied wallet connection:", err);
      }
    } else {
      alert("MetaMask not detected. Please install it.");
    }
  };

  const checkConnection = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_accounts" });
      if (accounts.length > 0) {
        setWalletAddress(accounts[0]);
      }
    }
  };

  useEffect(() => {
    checkConnection();
  }, []);

  return (
    <button onClick={connectWallet} style={styles.button}>
      {walletAddress ? (
        <>
          Connected: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
        </>
      ) : (
        "Connect Wallet"
      )}
    </button>
  );
};

const styles = {
  button: {
    padding: "10px 20px",
    backgroundColor: "#38a169",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "1rem",
  },
};

export default ConnectWallet;

 