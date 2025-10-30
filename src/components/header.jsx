import React, { useState } from "react";
import notification from "../assets/notifification.png";
import profile from "../assets/profileimg.png";
import { useNavigate } from "react-router-dom";

function Header({ setIsLoggedIn }) {
  const [searchText, setSearchText] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();

    setIsLoggedIn(false);
    setShowLogoutModal(false);
    navigate("/");
  };

  const containerStyle = {
    position: "relative",
    width: "420px",
    margin: "13px",
  };

  const iconStyle = {
    position: "absolute",
    top: "50%",
    left: "10px",
    transform: "translateY(-50%)",
    color: "#888",
    pointerEvents: "none",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 10px 10px 35px",
    border: "1px solid #ebe2e2",
    borderRadius: "8px",
    fontSize: "16px",
    outline: "none",
    height: "30px",
    fontSize: "13px",
    backgroundColor: "#FAFAFA",
    fontFamily: "Inter",
    fontWeight: "500",
  };

  return (
    <section
      className="header"
      style={{
        backgroundColor: "#fff",
        position: "fixed",
        top: 0,
        width: "87%",
        zIndex: "1000",
        left: 229,
        height: "55px",
        boxShadow: "0px 4px 12px #0000001A",
      }}
    >
      {/* <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ width: "70%" }}>
                    <div style={containerStyle}>
                        {searchText === '' && <i className="fas fa-search" style={iconStyle}></i>}
                        <input
                            type="text"
                            placeholder="Search here..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={inputStyle}
                        />
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#000", marginRight: "10px", width: "23%", position: 'relative' }}>
                    <p className='mb-0' style={{ fontSize: "12px",  fontFamily: "Inter",
      fontWeight:"500", }}>SKD CBSE Vrindavan, Lucknow</p>
                    <img src={notification} alt="" style={{ height: "28px" }} />
                    <img
                        src={profile}
                        alt=""
                        style={{ height: "35px", cursor: 'pointer' }}
                        onClick={() => setShowDropdown(!showDropdown)}
                    />
                    {showDropdown && (
                        <div style={{
                            position: 'absolute',
                            top: '60px',
                            right: 0,
                            background: '#fff',
                            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
                            borderRadius: '8px',
                            zIndex: 2000,
                            width: '150px',
                            padding: '10px'
                        }}>
                            <p
                                style={{ margin: 0, cursor: 'pointer', color: '#21263C', fontWeight: 'bold', fontFamily: "Merriweather Sans" }}
                                onClick={() => {
                                    setShowLogoutModal(true);
                                    setShowDropdown(false);
                                }}
                            >
                                Logout
                            </p>
                        </div>
                    )}
                </div>
            </div> */}

      {showLogoutModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 3000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "20px",
              padding: "30px",
              width: "300px",
              textAlign: "center",
              boxShadow: "0 0 20px rgba(0,0,0,0.2)",
              fontFamily: "Merriweather Sans",
            }}
          >
            <i
              className="fas fa-sign-out-alt"
              style={{
                fontSize: "32px",
                marginBottom: "10px",
                color: "#007BFF",
              }}
            ></i>
            <h3>Logout</h3>
            <p>Are you sure you want to logout?</p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                marginTop: "20px",
              }}
            >
              <button
                style={{
                  padding: "8px 16px",
                  background: "#ccc",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                style={{
                  padding: "8px 16px",
                  background: "#007BFF",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Header;
