import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import contractABI from "../abi/ContractABI.json";

const contractAddress = "0x85dD0541Ed91A278B51Ad841C56F2692b1B296da";

const CropList = () => {
  const [crops, setCrops] = useState([]);
  const [status, setStatus] = useState("");

  const fetchCrops = async () => {
    if (!window.ethereum) return alert("Please install MetaMask");

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, contractABI, provider);
      const allCrops = await contract.getAllCrops();
      setCrops(allCrops);
    } catch (error) {
      console.error("Error fetching crops:", error);
    }
  };

  const handleBuy = async (cropId, price) => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(contractAddress, contractABI, signer);

      const tx = await contract.buyCrop(cropId, { value: price });
      setStatus("Processing purchase...");
      await tx.wait();

      setStatus(`✅ Crop #${cropId} purchased successfully!`);
      fetchCrops(); // refresh after buy
    } catch (err) {
      console.error("❌ Purchase failed:", err);
      setStatus("❌ Purchase failed. Are you registered as a Consumer?");
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.listContainer}>
        <h2 style={{ textAlign: "center" }}>Available Crops</h2>
        <p style={{ textAlign: "center", color: "green" }}>{status}</p>
        {crops.length === 0 ? (
          <p>No crops found.</p>
        ) : (
          crops.map((crop, index) => (
            <div key={index} style={styles.card}>
              <p><strong>ID:</strong> {crop.cropId.toString()}</p>
              <p><strong>Name:</strong> {crop.cropName}</p>
              <p><strong>Quantity:</strong> {crop.quantity.toString()}</p>
              <p><strong>Price:</strong> {ethers.formatUnits(crop.price.toString(), "wei")} wei</p>
              <p><strong>Owner:</strong> {crop.currentOwner}</p>
              <p><strong>Sold:</strong> {crop.sold ? "Yes" : "No"}</p>

              {!crop.sold && (
                <button
                  onClick={() => handleBuy(crop.cropId, crop.price)}
                  style={styles.buyButton}
                >
                  Buy Crop
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundImage: `url("/bg-agriculture.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start"
  },
  listContainer: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    maxWidth: "700px",
    width: "100%"
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "15px",
    backgroundColor: "#f8f8f8"
  },
  buyButton: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "#38a169",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default CropList;

