import React from "react";
import profile from "../assets/profileimg.png";
import playlist from "../assets/baseline-playlist_add.png";
import exportBtn from "../assets/export.png";
import deleteBtn from "../assets/delete.png";
import addBtn from "../assets/add.png";
import leftArrow from "../assets/leftarrow.png";
import rightArrow from "../assets/rightarrow.png";
import actionIcon from "../assets/action.png";
import eyeEdit from "../assets/eyeedit.png";
import { Link } from 'react-router-dom';


const Item = () => {
  const styles = {
    container: {
      height: "100vh",
      marginTop: "56px",
      marginLeft: "15%",
      backgroundColor: "#FAFAFA",
      padding: "10px",
      fontFamily: "Inter",
      fontWeight: "500",
    },
    innerContainer: {
      marginLeft: "1%",
      marginRight:"1%",
      backgroundColor: "#FFFFFF",
      boxShadow: "0px 1px 8px #00000014",
      borderRadius: "4px",
      fontFamily: "Inter",
      fontWeight: "500",
      overflow: "auto",
      height: "100vh",
    },
    header: {
      fontSize: "18px",
      marginBottom: "10px",
      color: "#333",
      fontWeight: "bold",
    },
    topBar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 14px",
    },
    filterSection: {
      fontFamily: "Inter",
      fontWeight: "500",
      display: "flex",
      gap: "0.6rem",
      alignItems: "center",
      fontSize: "12px",
    },
    inputWrapper: {
      position: "relative",
      display: "inline-block",
    },
    input: {
      fontFamily: "Inter",
      fontWeight: "500",
      width: "220px",
      padding: "5px 30px",
      border: "1px solid #E0E0E0",
      borderRadius: "4px",
      fontSize: "14px",
      outline: "none",
      height: "24px",
      backgroundColor: "#F7F7FE",
      color: "#B7B7B7",
    },
    icon: {
      position: "absolute",
      left: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#888",
      fontSize: "14px",
    },
    buttonPrimary: {
      fontFamily: "Inter",
      fontWeight: "500",
      backgroundColor: "#408DFB",
      border: "none",
      color: "#fff",
      padding: "4px 10px",
      borderRadius: "4px",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
      display: "flex",
      alignItems: "center",
      fontSize: "12px",
    },
    buttonOutline: {
      fontFamily: "Inter",
      fontWeight: "500",
      border: "1.5px solid #e0e0e0",
      color: "#555",
      padding: "4px 10px",
      borderRadius: "4px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      fontSize: "12px",
    },
    buttonPlaylist: {
      fontFamily: "Inter",
      fontWeight: "500",
      backgroundColor: "transparent",
      border: "1.5px solid #e0e0e0",
      color: "#21263C",
      padding: "1px 3px",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "12px",
      transition: "all 0.3s ease",
    },
    table: {
      width: "100%",
    },
    th: {
      fontFamily: "Inter",
      textAlign: "left",
      fontWeight: "500",
      color: "#000",
      fontSize: "12px",
      padding: "8px 13px",
    },
    td: {
      verticalAlign: "middle",
      color: "#212529",
      fontSize: "12px",
      padding: "8px 13px",
      borderBottom: "1px solid #f1f1f0",
    },
    rowHover: {
      backgroundColor: "#e8f0fe",
    },
    profileImg: {
      width: "35px",
      height: "35px",
      borderRadius: "50%",
      objectFit: "cover",
    },
    subText: {
      fontSize: "12px",
      color: "#888",
    },
    actionButton: {
      background: "none",
      border: "none",
      color: "#0d6efd",
      cursor: "pointer",
      padding: "4px",
      borderRadius: "5px",
      transition: "background-color 0.2s ease",
    },
    itemName: {
      fontSize: "13px",
    },
  };

  const items = [
    {
      name: "General Knowledge 2023-24",
      code: "ABC-12345 - 5L",
      category: "Book",
      quantity: 1,
      unit: "Pcs.",
      amount: "₹1000.00",
      checked: true,
    },
    {
      name: "Trignometry",
      code: "ABC-12345 - 5L",
      category: "Book",
      quantity: 1,
      unit: "Pcs.",
      amount: "₹700.00",
      checked: false,
    },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Item</h2>
      <div style={styles.innerContainer}>
        <div style={styles.topBar}>
          <div style={styles.filterSection}>
            <button style={styles.buttonOutline}>
              <i className="fa-solid fa-filter" style={{ paddingRight: "5px" }}></i>
              Filters
            </button>
            <div style={styles.inputWrapper}>
              <i className="fa-solid fa-magnifying-glass" style={styles.icon}></i>
              <input type="text" placeholder="Search" style={styles.input} />
            </div>
          </div>
          <div style={styles.filterSection}>
            

            <Link to="/Addform" style={{ textDecoration: "none", color: "#fff" }}>
              <button
                style={styles.buttonPrimary}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#084cd5")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#408DFB")}
              >
                <img src={addBtn} alt="Add" style={{ paddingRight: "3px" }} />
                Add
              </button>
            </Link>

            <button
              style={{ ...styles.buttonPrimary, backgroundColor: "#FDECEA", color: "#EA4335", border: "1px solid #EA43354D" }}
            >
              <img src={deleteBtn} alt="Delete" style={{ paddingRight: "3px" }} />
              Delete
            </button>
            <button style={{ ...styles.buttonOutline, backgroundColor: "#F5F5F5", color: "#212529", border: "1px solid #E0E0E0" }}>
              <img src={exportBtn} alt="Export" style={{ paddingRight: "3px" }} />
              Export
            </button>
            <button style={styles.buttonPlaylist}>
              <img src={playlist} alt="Playlist" style={{ height: "20px", padding: "1px 2px" }} />
            </button>
            <p className="mb-0" style={{ fontSize: "13px" }}>1-10 of 120</p>
            <button style={{ border: "none", borderRadius: "50%", background: "none" }}>
              <img src={leftArrow} alt="Previous" style={{ height: "23px", width: "25px" }} />
            </button>
            <button style={{ border: "none", borderRadius: "50%", background: "none" }}>
              <img src={rightArrow} alt="Next" style={{ height: "20px", width: "24px" }} />
            </button>
          </div>
        </div>
        <table style={styles.table} cellSpacing={0}>
          <thead>
            <tr style={{ backgroundColor: "#00000029" }}>
              <th style={styles.th}>
                <input type="checkbox" />
              </th>
              <th style={styles.th}>Item Name</th>
              <th style={{ ...styles.th, width: "15%" }}>Category</th>
              <th style={{ ...styles.th, width: "15%" }}>Quantity</th>
              <th style={{ ...styles.th, width: "15%" }}>Unit</th>
              <th style={styles.th}>Per Unit Amount</th>
              <th style={{ ...styles.th, textAlign: "end" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={index}
                style={{ cursor: "pointer" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e8f0fe")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <td style={{ ...styles.td, width: "40px" }}>
                  <input type="checkbox" defaultChecked={item.checked} />
                </td>
                <td style={styles.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <img src={profile} alt="Profile" style={styles.profileImg} />
                    <div>
                      <div style={styles.itemName}>{item.name}</div>
                      <div style={styles.subText}>{item.code}</div>
                    </div>
                  </div>
                </td>
                <td style={styles.td}>{item.category}</td>
                <td style={styles.td}>{item.quantity}</td>
                <td style={styles.td}>{item.unit}</td>
                <td style={styles.td}>{item.amount}</td>
                <td style={{ ...styles.td, textAlign: "end" }}>
                  <button
                    style={styles.actionButton}
                    title="View"
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <img src={eyeEdit} alt="View" style={{ width: "21px" }} />
                  </button>
                  <button
                    style={styles.actionButton}
                    title="Action"
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <img src={actionIcon} alt="Action" style={{ width: "21px" }} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Item;