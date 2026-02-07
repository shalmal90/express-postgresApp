import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/items";

function App() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const result = await axios.get(API_URL);
    setItems(result.data);
  };

  const createItem = async () => {
    if (newItem.trim()) {
      const result = await axios.post(API_URL, { name: newItem });
      setItems([...items, result.data]);
      setNewItem("");
    }
  };

  const updateItem = async (id, newName) => {
    const result = await axios.put(`${API_URL}/${id}`, { name: newName });
    setItems(items.map(item => (item.id === id ? result.data : item)));
  };

  const deleteItem = async id => {
    await axios.delete(`${API_URL}/${id}`);
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="App">
      <h1>CRUD App with React and PostgreSQL</h1>
      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button onClick={createItem}>Add Item</button>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            <input
              type="text"
              value={item.name}
              onChange={(e) => updateItem(item.id, e.target.value)}
            />
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;