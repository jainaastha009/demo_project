
import React from "react";
import profile from '../assets/profileimg.png';

function stockadjustment() {

  
  const containerStyle = {
    width: "85%",
    height: "300px",
    marginTop: "60px",
    marginLeft: "15%",


    padding: "10px",
    fontFamily: "Merriweather Sans",

  };
  const innercontainer = {

    marginLeft: "1%",
    backgroundColor: "#FFFFFF",
    boxShadow: "0px 1px 8px #00000014",
    borderRadius: "8px",
    padding: "10px",
    fontFamily: "Merriweather Sans",
    overflow: "auto",
  };
  const headerStyle = {
    fontSize: "18px",
    marginBottom: "1.2rem",
    color: "#333",
    fontWeight: "bold",
  };

  const topBarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
  };

  const filterSectionStyle = {
    display: "flex",
    gap: "0.8rem",
    alignItems: "center",
  };

  const inputStyle = {
    width: "220px",
    padding: "0.4rem 0.8rem",
    border: '1px solid #B7B7B7',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    height: '30px',
    fontSize: '14px',
    backgroundColor: '#F7F7FE',
    color: "#B7B7B7"
  };

  const buttonPrimary = {
    backgroundColor: "#0d6efd",
    border: "none",
    color: "#fff",
    padding: "0.5rem 1.2rem",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.9rem",
    transition: "background-color 0.3s ease",
  };

  const buttonPrimaryHover = {
    backgroundColor: "#084cd5",
  };

  const buttonOutline = {
    backgroundColor: "transparent",
    border: "1.5px solid #B7B7B7",
    color: "#21263C",
    padding: "0.5rem 1.2rem",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.9rem",
    transition: "all 0.3s ease",

  };

  const buttonOutlineHover = {
    backgroundColor: "#0d6efd",
    color: "#fff",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px",
  };

  const thStyle = {
    textAlign: "left",
    padding: "0.8rem 1rem",
    fontWeight: "700",
    color: "#212529",
    fontSize: "14px",
    borderBottom: "2px solid #eee",
  };

  const tdStyle = {
    padding: "0.8rem 1rem",
    // backgroundColor: "#fafafa",
    // borderRadius: "8px",
    verticalAlign: "middle",
    color: "#212529",
    fontSize: "13px",
   
  };

  const rowHover = {
    backgroundColor: "#e8f0fe",
  };

  const profileImgStyle = {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 0 5px rgba(13, 110, 253, 0.3)",
  };

  const subTextStyle = {
    fontSize: "13px",
    color: "#888",
  };

  const actionButtonStyle = {
    background: "none",
    border: "none",
    color: "#0d6efd",
    cursor: "pointer",
    padding: "4px",
    borderRadius: "5px",
    transition: "background-color 0.2s ease",
  };

  const actionButtonHover = {
    backgroundColor: "#e3f2fd",
  };
  const itemname = {
    fontSize:"13px",
    // fontWeight:"bold"
  }

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Stock Adjustment</h2>

      <div style={innercontainer}>
        <div style={topBarStyle}>
          <div style={filterSectionStyle}>
            <button style={{ ...buttonOutline, cursor: "pointer" }} >
              <i className="bi bi-funnel-fill me-1"></i> Filters
            </button>
            <input
              type="text"
              placeholder="Search "
              style={inputStyle}
            />
          </div>

          <div style={filterSectionStyle}>
            <button
              style={buttonPrimary}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#084cd5")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#0d6efd")}
            >
              Add
            </button>
            {/* <button
              style={{ ...buttonPrimary, backgroundColor: "#dc3545" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#b02a37")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#dc3545")}
            >
              Delete
            </button> */}
            <button
              style={{ ...buttonOutline }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = "#0d6efd";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#0d6efd";
              }}
            >
              Export
            </button>
          </div>
        </div>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: "40px" }}>
                <input type="checkbox" />
              </th>
              <th style={thStyle}>Store</th>
              <th style={thStyle}>Item</th>
              <th style={thStyle}>AdjustmentType</th>
              <th style={thStyle}>Reason</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Created By</th>
            </tr>
          </thead>
          <tbody>
            <tr
              style={{ cursor: "pointer" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#e8f0fe")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              <td style={{ ...tdStyle, width: "40px" }}>
                <input type="checkbox"  />
              </td>
              <td style={tdStyle}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  {/* <img src={profile} alt="profile" style={profileImgStyle} /> */}
                  <div>
                    <div style={itemname}>Friends Shoes House</div>
                   
                  </div>
                </div>
              </td>
              <td style={tdStyle}>White Shoes</td>
              <td style={tdStyle}>Deduction</td>
              <td style={tdStyle}>Loss</td>
              <td style={tdStyle}>2</td>
              <td style={tdStyle}>Kartik Negi</td>
              {/* <td style={{ ...tdStyle, textAlign: "center" }}>
                <button
                  style={actionButtonStyle}
                  title="View"
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#e3f2fd")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    className="bi bi-eye"
                    viewBox="0 0 16 16"
                  >
                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zm-8 4a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-1a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                  </svg>
                </button>
              </td> */}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default stockadjustment;
