

import React from "react";

function stockalert() {
  const containerStyle = {
    marginLeft: "15%",
    marginTop: "50px",
    height: "calc(100vh - 55px)",
    overflowY: "auto",
    backgroundColor: "#F7F7FE",
  };

  const contentStyle = {
    padding: "20px",
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h2 style={{ fontSize: "17px", fontFamily: "Merriweather Sans" }}>
          Stock Alert
        </h2>

       
      </div>
    </div>
  );
}

export default stockalert;
