
import Itemscard from './components';
import { useState } from "react";
import './App.css';

const App = () => {

  const [itemsList, setItemsList] = useState([
    {
      id: 1,
      name: 'Milk',
      priority: 'High',
      isPurchased: false
    },
    {
      id: 2,
      name: 'Eggs',
      priority: 'Medium',
      isPurchased: true,
      completedAt: 1
    },
    {
      id: 3,
      name: 'Bread',
      priority: 'Low',
      isPurchased: false
    }
  ]);

  const [addedInputItem, setAddedInputItem] = useState("");

  // Sorting items
  function sortItems(items) {
    const priorityRank = {
      High: 3,
      Medium: 2,
      Low: 1
    };

    return [...items].sort((a, b) => {

      // Uncompleted items first
      if (a.isPurchased !== b.isPurchased) {
        return a.isPurchased ? 1 : -1;
      }

      // Sort uncompleted items by priority
      if (!a.isPurchased) {
        return priorityRank[b.priority] - priorityRank[a.priority];
      }

      // Latest completed items first
      return (b.completedAt || 0) - (a.completedAt || 0);
    });
  }

  // Toggle purchased status
  function TogglePurchased(itemId) {
    setItemsList(prevList =>
      sortItems(
        prevList.map(item =>
          item.id === itemId
            ? {
                ...item,
                isPurchased: !item.isPurchased,
                completedAt: !item.isPurchased ? Date.now() : null
              }
            : item
        )
      )
    );
  }

  // Change priority
  function ChangePriority(itemId, newPriority) {
    setItemsList(prevList =>
      sortItems(
        prevList.map(item =>
          item.id === itemId
            ? { ...item, priority: newPriority }
            : item
        )
      )
    );
  }

  // Delete item
  function DeleteItem(itemId) {
    setItemsList(prevList =>
      prevList.filter(item => item.id !== itemId)
    );
  }

  // Add new item
  function AddItem() {
    const newItem = {
      id: Date.now(),
      name: addedInputItem.trim(),
      priority: 'Medium',
      isPurchased: false
    };

    setItemsList(prevList =>
      sortItems([...prevList, newItem])
    );

    setAddedInputItem("");
  }

  // Count uncompleted items
  const count = itemsList.filter(item => !item.isPurchased).length;

  return (
    <div className="app">

      <h1>Shopping Item</h1>
      <p>Track items and get them</p>

      <div className="input-container">

        <input
          type="text"
          placeholder="Add new item"
          value={addedInputItem}
          onChange={(e) => setAddedInputItem(e.target.value)}
        />

        <button
          disabled={!addedInputItem.trim()}
          onClick={AddItem}
        >
          Add
        </button>

      </div>

      <ul>
        {itemsList.map(item => (
          <Itemscard
            key={item.id}
            item={item}
            Toggle_fun={TogglePurchased}
            Priority_fun={ChangePriority}
            Del_fun={DeleteItem}
          />
        ))}
      </ul>

      <hr />

      <p className="count">
        No. of items to buy: {count}
      </p>

    </div>
  );
};

export default App;
