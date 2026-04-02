import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { menuAPI } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Marketplace = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newName, setNewName] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState('Main Course');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await menuAPI.getAllItems();
      if (response.success) {
        setItems(response.data);
      } else {
        setError(response.message || 'Failed to fetch menu items');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!newName || !newPrice) {
      setError('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const response = await menuAPI.createItem({
        name: newName.trim(),
        description: newDescription.trim(),
        price: parseFloat(newPrice),
        category: newCategory,
        available: true,
      });

      if (response.success) {
        setItems([...items, response.data]);
        setNewName('');
        setNewDescription('');
        setNewPrice('');
        setNewCategory('Main Course');
        setError(null);
      } else {
        setError(response.message || 'Failed to create item');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      const response = await menuAPI.deleteItem(itemId);
      if (response.success) {
        setItems(items.filter((item) => item.id !== itemId));
      } else {
        setError(response.message || 'Failed to delete item');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) {
    return <p className="text-center mt-6">Please login to access the marketplace.</p>;
  }

  if (loading) {
    return <p className="text-center mt-6">Loading menu items...</p>;
  }

  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-6">Marketplace</h1>
      <p className="text-muted-foreground mb-4">Signed in as {user.name}.</p>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

      {user.role !== 'admin' ? (
        // Student View
        <>
          <p className="mb-4">Browse available items and add to cart.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <CardTitle>{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  <p className="text-xs text-gray-500 mb-2">Category: {item.category}</p>
                  <p className="font-semibold text-lg mb-3">₹{item.price.toFixed(2)}</p>
                  <Button
                    className="w-full"
                    onClick={() => addToCart(item)}
                    disabled={!item.available}
                  >
                    {item.available ? 'Add to Cart' : 'Unavailable'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        // Admin View
        <>
          <p className="mb-4">Admin marketplace dashboard: manage item catalog.</p>
          <div className="bg-white shadow rounded-lg p-4 mb-6 border">
            <h2 className="font-bold text-lg mb-4">Add New Menu Item</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Item name"
                className="border rounded px-3 py-2"
              />
              <input
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Description"
                className="border rounded px-3 py-2"
              />
              <input
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price"
                type="number"
                step="0.01"
                className="border rounded px-3 py-2"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="border rounded px-3 py-2"
              >
                <option value="Main Course">Main Course</option>
                <option value="Starters">Starters</option>
                <option value="Beverages">Beverages</option>
                <option value="Desserts">Desserts</option>
              </select>
              <Button onClick={handleAddItem} disabled={submitting}>
                {submitting ? 'Adding...' : 'Add Item'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(groupedItems).map(([category, categoryItems]) => (
              <div key={category} className="bg-white rounded-lg p-4 border shadow">
                <h3 className="text-xl font-bold mb-3">{category}</h3>
                {categoryItems.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No items</p>
                ) : (
                  categoryItems.map((item) => (
                    <div key={item.id} className="border-b py-3 flex justify-between items-start">
                      <div className="flex-1">
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                        <div className="text-sm font-bold">₹{item.price.toFixed(2)}</div>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {item.available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  ))
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Marketplace;
