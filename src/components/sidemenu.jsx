import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import logo from "../assets/shopperlogo.png";
import dashboard from "../assets/Dashboard.png";
import sale from "../assets/Sale.png";
import report from "../assets/Report.png";
import inventory from "../assets/Inventory.png";
import configuration from "../assets/Configuration.png";
import profilePic from "../assets/profileimg.png";

function Sidemenu({ setIsLoggedIn }) {
  const [dropdown, setDropdown] = useState({
    inventory: false,
    purchase: false,
    sale: false,
  });

  const [showProfile, setShowProfile] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const toggle = (key) => {
    setDropdown((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

const handleLogoutConfirm = () => {
  localStorage.clear();
  if (setIsLoggedIn) setIsLoggedIn(false);
  setShowLogoutModal(false);
  navigate("/"); 
};


  const styles = {
    container: {
      backgroundColor: "#fff",
      width: "230px",
      position: "fixed",
      left: 0,
      top: 0,
      height: "100vh",
      boxShadow: "2px 0 6px rgba(0,0,0,0.1)",
      fontFamily: "Merriweather Sans, sans-serif",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      overflow: "hidden",
      zIndex: 100,
    },
    header: {
      height: "55px",
      backgroundColor: "#21263C",
      display: "flex",
      paddingLeft: "20px",
      alignItems: "center",
      color: "#fff",
      fontWeight: "600",
      fontSize: "16px",
    },
    list: {
      listStyleType: "none",
      padding: "0px 10px",
      margin: 0,
      color: "#000",
      flex: 1,
      overflowY: "auto",
    },
    item: {
      marginTop: "15px",
      fontSize: "13px",
      padding: "8px 10px",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    link: {
      textDecoration: "none",
      color: "#000",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    label: {
      display: "flex",
      alignItems: "center",
    },
    icon: {
      height: "20px",
      marginRight: "8px",
      filter: "brightness(0)",
    },
    submenu: {
      listStyleType: "none",
      paddingLeft: "35px",
      marginTop: "8px",
    },
    submenuItem: {
      fontSize: "12px",
      padding: "6px 0",
    },
    profileSection: {
      borderTop: "1px solid #ddd",
      padding: "12px 15px",
      backgroundColor: "#f9f9f9",
      cursor: "pointer",
      position: "relative",
    },
    profileInfo: {
      display: "flex",
      alignItems: "center",
    },
    profileImage: {
      height: "35px",
      width: "35px",
      borderRadius: "50%",
      marginRight: "10px",
    },
    profileText: {
      display: "flex",
      flexDirection: "column",
      lineHeight: "1.2",
    },
    userName: {
      fontWeight: "600",
      fontSize: "13px",
      color: "#000",
    },
    userType: {
      fontSize: "11px",
      color: "#666",
    },
    logoutBox: {
      backgroundColor: "#fff",
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      borderRadius: "8px",
      padding: "10px",
      position: "absolute",
      bottom: "65px",
      left: "15px",
      width: "200px",
      zIndex: 10,
    },
    logoutButton: {
      backgroundColor: "#21263C",
      color: "#fff",
      border: "none",
      borderRadius: "4px",
      padding: "6px 12px",
      width: "100%",
      cursor: "pointer",
      fontSize: "13px",
    },
  };

  return (
    <>
      <aside style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h5 style={{ margin: 0 }}>School Visit</h5>
        </div>

        {/* Navigation */}
        <ul style={styles.list}>
          <li style={styles.item}>
            <Link to="/dashboard" style={styles.link}>
              <div style={styles.label}>
                <img src={dashboard} alt="" style={styles.icon} />
                Dashboard
              </div>
            </Link>
          </li>

          {/* Attendance Dropdown */}
          <li style={styles.item}>
            <div style={styles.link} onClick={() => toggle("inventory")}>
              <div style={styles.label}>
                <img src={dashboard} alt="" style={styles.icon} />
                Attendance
              </div>
              <i
                className={`fa-solid fa-caret-${dropdown.inventory ? "up" : "down"}`}
                style={{ fontSize: "12px" }}
              ></i>
            </div>
            {dropdown.inventory && (
              <ul style={styles.submenu}>
                <li style={styles.submenuItem}>
                  <Link to="/Item" style={{ textDecoration: "none", color: "#000" }}>
                    Student Attendance
                  </Link>
                </li>
                <li style={styles.submenuItem}>
                  <Link to="/itemgroup" style={{ textDecoration: "none", color: "#000" }}>
                    Employee Attendance
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* General Visitors */}
          <li style={styles.item}>
            <Link to="/general-visitors" style={styles.link}>
              <div style={styles.label}>
                <img src={dashboard} alt="" style={styles.icon} />
                General Visitors
              </div>
            </Link>
          </li>

          {/* Student Information */}
          <li style={styles.item}>
            <div style={styles.link} onClick={() => toggle("sale")}>
              <div style={styles.label}>
                <img src={dashboard} alt="" style={styles.icon} />
                Student Information
              </div>
              <i
                className={`fa-solid fa-caret-${dropdown.sale ? "up" : "down"}`}
                style={{ fontSize: "12px" }}
              ></i>
            </div>
            {dropdown.sale && (
              <ul style={styles.submenu}>
                <li style={styles.submenuItem}>
                  <Link to="/purchaseorder" style={{ textDecoration: "none", color: "#000" }}>
                    Student
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Employee Information */}
          <li style={styles.item}>
            <Link to="/employee-info" style={styles.link}>
              <div style={styles.label}>
                <img src={dashboard} alt="" style={styles.icon} />
                Employee Information
              </div>
            </Link>
          </li>

          {/* Settings */}
          <li style={styles.item}>
            <Link to="/settings" style={styles.link}>
              <div style={styles.label}>
                <img src={configuration} alt="" style={styles.icon} />
                Settings
              </div>
            </Link>
          </li>
        </ul>

        {/* Profile Section */}
        <div
          style={styles.profileSection}
          onClick={() => setShowProfile((prev) => !prev)}
        >
          <div style={styles.profileInfo}>
            <img src={profilePic} alt="User" style={styles.profileImage} />
            <div style={styles.profileText}>
              <span style={styles.userName}>School Visit</span>
              <span style={styles.userType}>Admin</span>
            </div>
          </div>

          {showProfile && (
            <div style={styles.logoutBox}>
              <button
                style={styles.logoutButton}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowLogoutModal(true);
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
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
            zIndex: 9999,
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
                onClick={handleLogoutConfirm}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidemenu;
