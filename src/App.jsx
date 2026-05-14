import { useEffect, useMemo, useState } from "react";

export default function App() {
  
  const [subscriptions, setSubscriptions] = useState(() => {
    const savedData = localStorage.getItem("subscriptions");

    return savedData ? JSON.parse(savedData) : [];
  });
   const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [planName, setPlanName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [category, setCategory] = useState("Entertainment");
  const [status, setStatus] = useState("Active");

  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [sortType, setSortType] = useState("newest");

 
  useEffect(() => {
    localStorage.setItem(
      "subscriptions",
      JSON.stringify(subscriptions)
    );
  }, [subscriptions]);

 
  const totalRevenue = subscriptions.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  const filteredSubscriptions = useMemo(() => {
    let filtered = subscriptions.filter((item) =>
      item.planName
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    if (sortType === "highest") {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (sortType === "lowest") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sortType === "oldest") {
      filtered.sort((a, b) => a.id - b.id);
    }

    if (sortType === "newest") {
      filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
  }, [subscriptions, search, sortType]);

 
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!planName || !price || !duration) {
      alert("Please fill all fields");
      return;
    }

    if (isNaN(price)) {
      alert("Price must be numeric");
      return;
    }

    if (editingId) {
      const updatedSubscriptions = subscriptions.map(
        (item) =>
          item.id === editingId
            ? {
                ...item,
                planName,
                price,
                duration,
                category,
                status,
              }
            : item
      );

      setSubscriptions(updatedSubscriptions);

      alert("Subscription Updated");
    } else {
      const newSubscription = {
        id: Date.now(),
        planName,
        price,
        duration,
        category,
        status,
        createdAt: new Date().toLocaleDateString(),
      };

      setSubscriptions([
        ...subscriptions,
        newSubscription,
      ]);

      alert("Subscription Added");
    }

    clearForm();
  };

  
  const clearForm = () => {
    setPlanName("");
    setPrice("");
    setDuration("");
    setCategory("Entertainment");
    setStatus("Active");
    setEditingId(null);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (!confirmDelete) return;

    const updatedData = subscriptions.filter(
      (item) => item.id !== id
    );

    setSubscriptions(updatedData);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setPlanName(item.planName);
    setPrice(item.price);
    setDuration(item.duration);
    setCategory(item.category);
    setStatus(item.status);

    setShowModal(true);
  };

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      {}

      <div className="sidebar">
        <h2></h2>

        

        <button
          className="add-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Subscription
        </button>
      </div>

      {}

      <div className="content">
        <div className="top-bar">
          <div>
            <h1>Subscription Dashboard</h1>
            <p>
              Manage all your premium subscriptions
            </p>
          </div>

          <div className="stats-grid">
            <div className="stats-card">
              <h2>{subscriptions.length}</h2>
              <span>Total Plans</span>
            </div>

            <div className="stats-card">
              <h2>₹ {totalRevenue}</h2>
              <span>Total Revenue</span>
            </div>
          </div>
        </div>

        {}

        <div className="filters">
          <input
            type="text"
            placeholder="Search Subscription"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="highest">
              Highest Price
            </option>
            <option value="lowest">
              Lowest Price
            </option>
          </select>
        </div>

        {}

        <div className="card-container">
          {filteredSubscriptions.length === 0 ? (
            <div className="empty-card">
              <h2>No Subscription Found</h2>
            </div>
          ) : (
            filteredSubscriptions.map((item) => (
              <div className="card" key={item.id}>
                <div className="card-top">
                  <div className="icon">⭐</div>

                  <span
                    className={
                      item.status === "Active"
                        ? "status active"
                        : "status expired"
                    }
                  >
                    {item.status}
                  </span>
                </div>

                <h2>{item.planName}</h2>

                <h3>₹ {item.price}</h3>

                <p>{item.duration}</p>

                <div className="category">
                  {item.category}
                </div>

                <div className="date">
                  Created: {item.createdAt}
                </div>

                <div className="card-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(item.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>
                {editingId
                  ? "Edit Subscription"
                  : "Add Subscription"}
              </h2>

              <button onClick={clearForm}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Plan Name"
                value={planName}
                onChange={(e) =>
                  setPlanName(e.target.value)
                }
              />

              <input
                type="text"
                placeholder="Price"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
              />

              <input
                type="text"
                placeholder="Duration"
                value={duration}
                onChange={(e) =>
                  setDuration(e.target.value)
                }
              />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <option>Entertainment</option>
                <option>Software</option>
                <option>Cloud</option>
                <option>Education</option>
              </select>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
              >
                <option>Active</option>
                <option>Expired</option>
              </select>

              <button type="submit" className="save-btn">
                {editingId
                  ? "Update Subscription"
                  : "Save Subscription"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}