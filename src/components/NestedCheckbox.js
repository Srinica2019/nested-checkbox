import React, { useState } from "react";
import "./NestedCheckbox.css";

export default function NestedCheckbox() {
  const [selected, setSelected] = useState({
    fruits: { apple: false, banana: false, orange: false },
    vegetables: { carrot: false, broccoli: false, potato: false },
  });

  // Check if all items in a category are selected
  const isCategorySelected = (category) =>
    Object.values(selected[category]).every(Boolean);

  // Check if all items overall are selected
  const isAllSelected =
    Object.values(selected.fruits).every(Boolean) &&
    Object.values(selected.vegetables).every(Boolean);

  // Toggle Select All
  const handleSelectAll = (checked) => {
    setSelected({
      fruits: { apple: checked, banana: checked, orange: checked },
      vegetables: { carrot: checked, broccoli: checked, potato: checked },
    });
  };

  // Toggle Category
  const handleCategory = (category, checked) => {
    setSelected({
      ...selected,
      [category]: Object.fromEntries(
        Object.keys(selected[category]).map((item) => [item, checked])
      ),
    });
  };

  // Toggle Individual Item
  const handleItem = (category, item, checked) => {
    setSelected({
      ...selected,
      [category]: { ...selected[category], [item]: checked },
    });
  };

  return (
    <div className="checkbox-container">
      <h2>Nested Checkbox</h2>

      {/* Select All */}
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) => handleSelectAll(e.target.checked)}
        />
        Select All
      </label>

      {/* Fruits Category */}
      <div className="category">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={isCategorySelected("fruits")}
            onChange={(e) => handleCategory("fruits", e.target.checked)}
          />
          Fruits
        </label>
        <div className="items">
          {Object.keys(selected.fruits).map((fruit) => (
            <label key={fruit} className="checkbox-label">
              <input
                type="checkbox"
                checked={selected.fruits[fruit]}
                onChange={(e) =>
                  handleItem("fruits", fruit, e.target.checked)
                }
              />
              {fruit.charAt(0).toUpperCase() + fruit.slice(1)}
            </label>
          ))}
        </div>
      </div>

      {/* Vegetables Category */}
      <div className="category">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={isCategorySelected("vegetables")}
            onChange={(e) => handleCategory("vegetables", e.target.checked)}
          />
          Vegetables
        </label>
        <div className="items">
          {Object.keys(selected.vegetables).map((veg) => (
            <label key={veg} className="checkbox-label">
              <input
                type="checkbox"
                checked={selected.vegetables[veg]}
                onChange={(e) =>
                  handleItem("vegetables", veg, e.target.checked)
                }
              />
              {veg.charAt(0).toUpperCase() + veg.slice(1)}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
