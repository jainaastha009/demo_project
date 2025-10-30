import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, deleteItem, updateItem } from "../redux/purchaseOrderSlice";

function PurchaseOrder() {
  const list = useSelector((state) => state.purchaseOrder.items);
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editSno, setEditSno] = useState(null);

  const handleAddClick = () => {
    setItemName("");
    setItemQuantity("");
    setEditMode(false);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!itemName || !itemQuantity) {
      alert("Please enter item name and quantity.");
      return;
    }

    const quantity = parseInt(itemQuantity);

    if (editMode) {
      dispatch(updateItem({ sno: editSno, name: itemName, quantity }));
    } else {
      const newItem = {
        sno: list.length + 1,
        name: itemName,
        quantity,
      };
      dispatch(addItem(newItem));
    }

    setShowForm(false);
    setItemName("");
    setItemQuantity("");
    setEditMode(false);
  };

  const handleDelete = (sno) => {
    dispatch(deleteItem(sno));
  };

  const handleEdit = (item) => {
    setItemName(item.name);
    setItemQuantity(item.quantity);
    setEditSno(item.sno);
    setEditMode(true);
    setShowForm(true);
  };

  return (
    <div
      style={{
        marginLeft: "15%",
        marginTop: "50px",
        height: "calc(100vh - 55px)",
        overflowY: "auto",
        backgroundColor: "#F7F7FE",
      }}
    >
      <div style={{ padding: "20px" }}>
        <h2 style={{ fontSize: "17px", fontFamily: "Merriweather Sans" }}>
          Purchase Order
        </h2>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <button className="btn bg-secondary" onClick={handleAddClick}>
                Add
              </button>
            </div>
          </div>

          {showForm && (
            <div className="row mt-3">
              <div className="col-md-6">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Item Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={itemName}
                      placeholder="Enter a Item"
                      onChange={(e) => setItemName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Quantity</label>
                    <input
                      type="number"
                      className="form-control"
                      value={itemQuantity}
                      placeholder="Enter a quantity"
                      onChange={(e) => setItemQuantity(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-success">
                    {editMode ? "Update" : "Submit"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {!showForm &&
            <div className="row mt-3">
            <div className="col-md-12">
              <table className="responsive w-100 table table-bordered">
                <thead>
                  <tr className="bg-secondary text-light text-center">
                    <td>S.No.</td>
                    <td>Item Name</td>
                    <td>Quantity</td>
                    <td>Actions</td>
                  </tr>
                </thead>
                <tbody>
                  {list.map((item) => (
                    <tr key={item.sno}>
                      <td className="text-center">{item.sno}</td>
                      <td className="text-center">{item.name}</td>
                      <td className="text-center">{item.quantity}</td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(item.sno)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {list.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          }
        </div>
      </div>
    </div>
  );
}

export default PurchaseOrder;
