import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import components
import FarmerRegister from "./components/Farmer/FarmerRegister";
import AddCrop from "./components/Farmer/AddCrop";

import TraderRegister from "./components/Trader/TraderRegister";
import BuyFromFarmer from "./components/Trader/BuyFromFarmer";

import ProcessorRegister from "./components/Processor/ProcessorRegister";
import DistributeProduct from "./components/Distributor/DistributeProduct";

import WholesalerRegister from "./components/Wholesaler/WholesalerRegister";
import BuyFromDistributor from "./components/Wholesaler/BuyFromDistributor";

import RetailerRegister from "./components/Retailer/RetailerRegister";
import BuyFromWholesaler from "./components/Retailer/BuyFromWholesaler";

import ConsumerRegister from "./components/Consumer/ConsumerRegister";
import BuyFromRetailer from "./components/Consumer/BuyFromRetailer";

const App = () => {
  return (
    <Router>
      <div style={styles.navbar}>
        <Link to="/" style={styles.link}>🏠 Home</Link>
        <Link to="/farmer/register" style={styles.link}>👨‍🌾 Farmer</Link>
        <Link to="/trader/register" style={styles.link}>📦 Trader</Link>
        <Link to="/processor/register" style={styles.link}>🏭 Processor</Link>
        <Link to="/distributor/distribute" style={styles.link}>🚚 Distributor</Link>
        <Link to="/wholesaler/register" style={styles.link}>🏪 Wholesaler</Link>
        <Link to="/retailer/register" style={styles.link}>🛍 Retailer</Link>
        <Link to="/consumer/register" style={styles.link}>👩‍👧 Consumer</Link>
      </div>

      <Routes>
        {/* Farmer */}
        <Route path="/farmer/register" element={<FarmerRegister />} />
        <Route path="/farmer/add-crop" element={<AddCrop />} />

        {/* Trader */}
        <Route path="/trader/register" element={<TraderRegister />} />
        <Route path="/trader/buy" element={<BuyFromFarmer />} />

        {/* Processor */}
        <Route path="/processor/register" element={<ProcessorRegister />} />

        {/* Distributor */}
        <Route path="/distributor/distribute" element={<DistributeProduct />} />

        {/* Wholesaler */}
        <Route path="/wholesaler/register" element={<WholesalerRegister />} />
        <Route path="/wholesaler/buy" element={<BuyFromDistributor />} />

        {/* Retailer */}
        <Route path="/retailer/register" element={<RetailerRegister />} />
        <Route path="/retailer/buy" element={<BuyFromWholesaler />} />

        {/* Consumer */}
        <Route path="/consumer/register" element={<ConsumerRegister />} />
        <Route path="/consumer/buy" element={<BuyFromRetailer />} />
      </Routes>
    </Router>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#2d3436",
    padding: "10px",
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  link: {
    color: "white",
    textDecoration: "none",
    margin: "10px",
    fontWeight: "bold",
  },
};

export default App;
