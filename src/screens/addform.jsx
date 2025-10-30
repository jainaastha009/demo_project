import React, { useState } from "react";
import fullDress from "../assets/fulldress.png";
import WholeDress from "../assets/wholedresscode.png";

const Item = () => {
  const [selectedOption, setSelectedOption] = useState("");

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      // height: "100vh",
      marginTop: "56px",
      marginLeft: "15%",
      backgroundColor: "#FAFAFA",
      padding: "10px",
      fontFamily: "Inter",
      fontWeight: "500",
    },
    header: {
      fontSize: "18px",
      marginBottom: "10px",
      color: "#333",
      fontWeight: "bold",
    },
    innerContainer: {
      marginLeft: "1%",
      marginRight: "1%",
      backgroundColor: "#FFFFFF",
      boxShadow: "0px 1px 8px #00000014",
      borderRadius: "4px",
      fontFamily: "Inter",
      fontWeight: "500",
      // overflow: "auto",
      // height: "100vh",
      paddingBottom: "30px",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>
        <span style={{ color: "#408DFB" }}>Item</span> &gt; Add
      </h2>

      <div style={styles.innerContainer}>
        <div
          className="container py-3"
          style={{ maxHeight: "80vh", overflowY: "auto", padding: "15px" }}
        >
          <div className="row mb-3">
            {/* Store Dropdown */}
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Store
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">Select</option>
                    <option value="apple">Fresh Collection</option>
                    <option value="banana">Old Collection</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Item Name
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter item name"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Category*
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">Clothes</option>
                    <option value="apple">Fresh Clothes</option>
                    <option value="banana">Old Clothes</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Sub-Category
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">Select</option>
                    <option value="apple">Pants</option>
                    <option value="banana">Shirts </option>
                  </select>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    SKU *
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="66573"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    HSN Code
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="54627"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3 bg-body-secondary">
                <p className="mb-0 p-1 px-3" style={{ fontSize: "15px" }}>
                  Item Specification
                </p>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Dimensions (Length X Width X Height)
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Dimensions"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Weight (In kg)
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Weight"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Gender
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">Select Gender</option>
                    <option value="apple">Male</option>
                    <option value="banana">Female</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Brand
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">Select Brand</option>
                    <option value="apple">VH</option>
                    <option value="banana">HM</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-6">
                  <img
                    src={fullDress}
                    alt=""
                    className="img-fluid border rounded"
                  />
                </div>
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-6">
                      <img
                        src={WholeDress}
                        alt=""
                        className="img-fluid border rounded"
                      />
                    </div>
                    <div className="col-md-6">
                      <img
                        src={WholeDress}
                        alt=""
                        className="img-fluid border rounded"
                      />
                    </div>
                  </div>
                  <div className="row mt-4">
                    <div className="col-md-6">
                      <img
                        src={WholeDress}
                        alt=""
                        className="img-fluid border rounded"
                      />
                    </div>
                    <div className="col-md-6">
                      <img
                        src={WholeDress}
                        alt=""
                        className="img-fluid border rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <p className="pt-3" style={{ fontSize: "13px" }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
                  dolores blanditiis quod est, perferendis aperiam explicabo
                  tempore dolorem, autem tempora ratione officia velit. Qui
                  tempora ipsa esse eos laboriosam commodi!
                </p>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Material
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Select Material"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Unit
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Select Unit"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-3 bg-body-secondary">
            <div className="col-md-12">
              <p className="mb-0 p-1 px-3" style={{ fontSize: "15px" }}>
                Product Information
              </p>
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-md-6">
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Product Type*
                  </label>
                  <br />

                  <div
                    style={{ border: "1px solid #B7B7B7", borderRadius: "5px" }}
                  >
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="amountType"
                        value="included"
                      />
                      <label
                        className="form-check-label"
                        style={{ fontSize: "13px" }}
                      >
                        Single Product
                      </label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="amountType"
                        value="excluded"
                      />
                      <label
                        className="form-check-label"
                        style={{ fontSize: "13px" }}
                      >
                        Multi Product
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Tax Preference*
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Taxable"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Actual Price
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Amount"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Discount Type
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Discount Value"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Opening Stock
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Quantity"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Opening Stock Rate per Unit
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Amount"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="storeDropdown"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Tax Rate
                  </label>
                  <select
                    id="storeDropdown"
                    className="form-select p-1"
                    value={selectedOption}
                    onChange={handleChange}
                    style={{ fontSize: "13px" }}
                  >
                    <option value="">GS12</option>
                    <option value="apple">Null</option>
                    <option value="banana">Null</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Item Name
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter item name"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Selling Price*
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Amount"
                    style={{ fontSize: "13px" }}
                  />
                </div>
                <div className="col-md-6">
                  <label
                    htmlFor="itemName"
                    className="form-label mb-0"
                    style={{ fontSize: "14px" }}
                  >
                    Low Stock Alert*
                  </label>
                  <input
                    type="text"
                    id="itemName"
                    className="form-control p-1"
                    placeholder="Enter Count"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 text-end">
              <div>
                <button class="btn bg-body`-secondary m-2" type="button">
                  Cancel
                </button>
                <button class="btn btn-primary" type="button">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Item;
