

import React, { useState } from "react";

function customer() {
const [count, setCount ] = useState(5);


const AddValue = ()=>{
  setCount=(count +1);
}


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
         Customer
        </h2>
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="counterbix">
                  <h3>Counter: {count}</h3>
                  <button onClick={AddValue}>Add</button>
                  <br/>
                  <button>Remove</button>
                </div>
              </div>
            </div>
          </div>
       
      </div>
    </div>
  );
}

export default customer;
