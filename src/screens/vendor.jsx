import React, { useState } from "react";

function Vendor() {
  const [count, setCount] = useState(15);

  const AddValue = () => {
    setCount(prev => prev+1);
    setCount(prev => prev+1);
      setCount(prev => prev+1);
       setCount(prev => prev+1) ;setCount(prev => prev+1)
  };

  const removeValue = () => {
    // setCount(count - 1);
    if(count>0){
     setCount(count - 1);
    }

    
  };

  const containerStyle = {
    marginLeft: "13%",
    marginTop: "50px",
    height: "calc(100vh - 55px)",
    overflowY: "auto",
    backgroundColor: "#F7F7FE",
  };

  const contentStyle = {
    padding: "20px",
  };

  const counterBoxStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    textAlign: "center",
    marginTop: "30px",
  };

  const headingStyle = {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#333",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    fontSize: "16px",
    backgroundColor: "#194880",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h2 style={{ fontSize: "17px", fontFamily: "Merriweather Sans" }}>
          Vendor
        </h2>

        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div style={counterBoxStyle}>
                <h3 style={headingStyle}>Counter: {count}</h3>
                <button
                  style={buttonStyle}
                  onMouseOver={(e) => (e.target.style.backgroundColor = "#163b6b")}
                  onMouseOut={(e) => (e.target.style.backgroundColor = "#194880")}
                  onClick={AddValue}
                >
                  Add
                </button>
                <button
                  style={buttonStyle}
                  onMouseOver={(e) => (e.target.style.backgroundColor = "#163b6b")}
                  onMouseOut={(e) => (e.target.style.backgroundColor = "#194880")}
                  onClick={removeValue}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vendor;
