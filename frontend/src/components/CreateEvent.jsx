import React, { useState } from 'react';

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: '', organization: '', location: '', description: '', slotsAvailable: '', duration: '', category: 'Environment'
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/v1/events/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          slotsAvailable: Number(formData.slotsAvailable) // Cast to numeric value
        })
      });
      const data = await response.json();

      if (data.success) {
        setMessage('Initiative launched and published beautifully!');
        setFormData({ title: '', organization: '', location: '', description: '', slotsAvailable: '', duration: '', category: 'Environment' });
      } else {
        setMessage(data.message || 'Failed to publish event.');
      }
    } catch (err) {
      console.error("Event creation error:", err);
      setMessage('Server connection failed.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl border border-gray-100 p-10 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Publish New Initiative</h2>
        <p className="text-sm text-gray-400 mb-8">Deploy resources and map volunteers out to fields of action.</p>

        {message && (
          <div className="mb-6 p-4 bg-[#FFD3B6]/20 text-gray-800 border border-[#FFD3B6] rounded-xl text-sm font-medium">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Initiative Title</label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange} placeholder="Coastal Cleanup" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Hosting Organization</label>
              <input type="text" name="organization" required value={formData.organization} onChange={handleChange} placeholder="Change Makers" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Location / City</label>
              <input type="text" name="location" required value={formData.location} onChange={handleChange} placeholder="Chittagong" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Total Slots Available</label>
              <input type="number" name="slotsAvailable" required value={formData.slotsAvailable} onChange={handleChange} placeholder="50" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Duration</label>
              <input type="text" name="duration" required value={formData.duration} onChange={handleChange} placeholder="3 Hours" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800">
              <option value="Environment">Environment</option>
              <option value="Relief">Relief</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Mission Outline / Description</label>
            <textarea rows="4" name="description" required value={formData.description} onChange={handleChange} placeholder="Describe the responsibilities and scope of this drive..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800"></textarea>
          </div>

          <button type="submit" className="w-full py-3.5 bg-[#FFD3B6] text-gray-800 font-bold rounded-xl hover:bg-[#fcc4a1] transition-all shadow-xs mt-4">
            Launch Event
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;