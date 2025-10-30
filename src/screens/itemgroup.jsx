import React, { useState, useCallback, useRef, useEffect } from "react";

function Item() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "123456789";
    if (charAllowed) str += "{}!`~@#$%^&*()_[]";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  const wrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f4f4f4",
    fontFamily: "Merriweather Sans",
  };

  const containerStyle = {
    backgroundColor: 'lightgray',
    padding: "30px",
    borderRadius: "10px",
    // boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    width: "500px",
    maxWidth: "90%",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "20px",
  };

  const buttonStyle = {
    backgroundColor: "#194880",
    color: "#fff",
    padding: "5px 20px",
    fontSize: "15px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    marginLeft: "5px",
    marginBottom:'20px'
  };

  const inlineRow = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: "15px",
    gap: "10px",
  };

  const checkboxContainer = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  };

  return (
    <div style={wrapperStyle}>
      <div style={containerStyle}>
        <h5 style={{ marginBottom: "20px", textAlign: "center", fontWeight: "bold" }}>
           Password Generator
        </h5>

        <div style={{ display: "flex", gap: "0px" }}>
          <input
            type="text"
            value={password}
           readOnly
            ref={passwordRef}
            style={inputStyle}
            placeholder="Generated password"
          />
          <button onClick={copyPasswordToClipboard} style={buttonStyle}>
            Copy
          </button>
        </div>

        <div style={inlineRow}>
          <label style={{ flex: 1 }}>
            Length: <strong>{length}</strong>
          </label>
          <input
            type="range"
            min={8}
            max={50}
            value={length}
            onChange={(e) => setLength(e.target.value)}
            style={{ flex: 2 }}
          />
        </div>

        <div style={inlineRow}>
          <label style={checkboxContainer}>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            Include Numbers
          </label>

          <label style={checkboxContainer}>
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
            />
            Include Special Characters
          </label>
        </div>
      </div>
    </div>
  );
}

export default Item;
