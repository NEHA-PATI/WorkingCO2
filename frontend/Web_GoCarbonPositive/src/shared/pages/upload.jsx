import React, { useState } from "react";
import "@shared/ui/styles/upload.css";

import { LuTreePine } from "react-icons/lu";
import { MdSolarPower } from "react-icons/md";
import { MdElectricCar } from "react-icons/md";

import PopupForms from "@shared/pages/popupform";
import { assetApiClient } from "@shared/utils/apiClient";

const Upload = () => {
  const [activeEVPopup, setActiveEVPopup] = useState(false);
  const [activeTreePopup, setActiveTreePopup] = useState(false);
  const [activeSolarPopup, setActiveSolarPopup] = useState(false);

  const [evList, setEvList] = useState([]);
  const [, setEvCount] = useState(0);
  const [solarCount, setSolarCount] = useState(0);

  // const handleSaveEV = (data) => {
  //   console.log('Saved EV:', data);
  //   setEvCount(evCount + 1);
  //   setActiveEVPopup(false);
  // };
  const handleSaveEV = async (formData) => {
    try {
      const res = await assetApiClient.post("/evmasterdata", formData);

      const savedVehicle = res.data?.data || res.data;
      setEvList((prev) => [...prev, savedVehicle]);
      setEvCount(res.data?.evCount ?? evList.length + 1);
      setActiveEVPopup(false);
    } catch (error) {
      console.error("Error saving EV:", error);
    }
  };

  const handleSaveTree = (data) => {
    console.log("Saved Tree:", data);
    setActiveTreePopup(false);
  };

  const handleSaveSolar = (data) => {
    console.log("Saved Solar:", data);
    setSolarCount(solarCount + 1);
    setActiveSolarPopup(false);
  };

  return (
    <div className="dashboard-container">
      <div className="card electric-vehicle">
        <h2 className="card-title">
          <MdElectricCar className="card-icon" style={{ color: "#3b82f6" }} />
          Electric Vehicle
        </h2>
        <p className="subtitle">Smart mobility tracking</p>
        <button
          className="add-button blue"
          onClick={() => setActiveEVPopup(true)}
        >
          + Add EV Details
        </button>
      </div>

      <div className="card trees">
        <h2 className="card-title">
          <LuTreePine className="card-icon" style={{ color: "#10b981" }} />
          Trees
        </h2>
        <p className="subtitle">Nature conservation</p>
        <button
          className="add-button green"
          onClick={() => setActiveTreePopup(true)}
        >
          + Add Tree Details
        </button>
      </div>

      <div className="card solar-panel">
        <h2 className="card-title">
          <MdSolarPower className="card-icon" style={{ color: "#f59e0b" }} />
          Solar Panel
        </h2>
        <p className="subtitle">Renewable energy</p>
        <button
          className="add-button orange"
          onClick={() => setActiveSolarPopup(true)}
        >
          + Add Solar Details
        </button>
      </div>

      <PopupForms
        activeEVPopup={activeEVPopup}
        setActiveEVPopup={setActiveEVPopup}
        activeTreePopup={activeTreePopup}
        setActiveTreePopup={setActiveTreePopup}
        activeSolarPopup={activeSolarPopup}
        setActiveSolarPopup={setActiveSolarPopup}
        handleSaveEV={handleSaveEV}
        handleSaveTree={handleSaveTree}
        handleSaveSolar={handleSaveSolar}
        setEvCount={setEvCount}
        setSolarCount={setSolarCount}
      />
    </div>
  );
};

export default Upload;
