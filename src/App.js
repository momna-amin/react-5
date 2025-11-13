import React, { useState } from "react";
import "./App.css";

function App() {
  // Step 1: Initialize state for items
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  // Step 2: Add new item
  const handleAddItem = () => {
    if (name.trim() === "" || category.trim() === "") return;
    const newItem = {
      id: Date.now(),
      name,
      category,
      purchased: false,
    };
    setItems([...items, newItem]);
    setName("");
    setCategory("");
  };

  // Step 3: Mark as purchased
  const handleTogglePurchased = (id) => {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, purchased: !item.purchased } : item
    );
    setItems(updatedItems);
  };

  // Step 4: Remove item
  const handleRemoveItem = (id) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  };

  return (
    <div className="container">
      <h1>🛒 Shopping List</h1>

      {/* Add Item Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button onClick={handleAddItem}>Add Item</button>
      </div>

      {/* Display Items */}
      <ul className="item-list">
        {items.length === 0 ? (
          <p className="empty">No items added yet 😅</p>
        ) : (
          items.map((item) => (
            <li
              key={item.id}
              className={item.purchased ? "purchased" : ""}
            >
              <div>
                <strong>{item.name}</strong> <span>({item.category})</span>
              </div>
              <div className="actions">
                <button
                  className="purchase-btn"
                  onClick={() => handleTogglePurchased(item.id)}
                >
                  {item.purchased ? "Undo" : "Purchased"}
                </button>
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
