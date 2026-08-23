import React, { useState } from 'react';

export default function TodoPage() {
  const [itemName, setItemName] = useState('');
  const [itemDescription, setItemDescription] = useState('');
  // Added Item ID state
  const [itemId, setItemId] = useState('');
  // Added Item UUID state
const [itemUuid, setItemUuid] = useState('');
  // Added Item Hash state
const [itemHash, setItemHash] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/submittodoitem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemName, itemDescription, itemId, itemUuid, itemHash }),
      });
      
      if (response.ok) {
        alert('To-Do item submitted successfully!');
        setItemName('');
        setItemDescription('');
        setItemId('');
        setItemUuid('');
        setItemHash('');
      } else {
        alert('Failed to submit item.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Create To-Do Item</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Item Name:</label>
          <input 
            type="text" 
            value={itemName} 
            onChange={(e) => setItemName(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Item Description:</label>
          <textarea 
            value={itemDescription} 
            onChange={(e) => setItemDescription(e.target.value)} 
            required 
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        {/* Item ID Field */}
        <div style={{ marginTop: '10px' }}>
          <label>Item ID:</label>
          <input type="text" value={itemId} onChange={(e) => setItemId(e.target.value)} required />
          </div>
          
        {/* Item UUID Field */}
        <div style={{ marginTop: '10px' }}>
          <label>Item UUID:</label>
          <input type="text" value={itemUuid} onChange={(e) => setItemUuid(e.target.value)} required />
        </div>
        {/* Item Hash Field */}
        <div style={{ marginTop: '10px' }}>
          <label>Item Hash:</label>
          <input type="text" value={itemHash} onChange={(e) => setItemHash(e.target.value)} required />
        </div>

        <button type="submit" style={{ padding: '10px 15px' }}>Submit</button>
      </form>
    </div>
  );
}