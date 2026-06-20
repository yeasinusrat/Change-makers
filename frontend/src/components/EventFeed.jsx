import React, { useState, useEffect } from 'react';

const EventFeed = () => {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(true);

  // 📍 DYNAMIC: Pulls the logged-in user session ID directly from local storage
  const currentUserId = localStorage.getItem('userId'); 

  // Fetch all events on load
  useEffect(() => {
    fetch('http://localhost:5000/api/v1/events')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setEvents(data.data);
        }
      })
      .catch(err => console.error("Error fetching events:", err));
  }, []);

  // Handle clicking the "Join Mission" button
  const handleJoin = async (eventId) => {
    setMessage('');
    
    if (!currentUserId) {
      setIsSuccess(false);
      setMessage('Please log in first to sign up as a volunteer.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/v1/events/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, userId: currentUserId })
      });
      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setMessage('Successfully registered for this initiative!');
        // Update slot counter instantly in frontend view state
        setEvents(events.map(ev => ev._id === eventId ? { ...ev, slotsAvailable: ev.slotsAvailable - 1 } : ev));
      } else {
        setIsSuccess(false);
        setMessage(data.message || 'Registration failed.');
      }
    } catch (err) {
      console.error("Error joining event:", err);
      setIsSuccess(false);
      setMessage('Server error, please try again.');
    }
  };

  return (
    <div className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Current Initiatives</h2>
          <p className="text-sm text-gray-400">Discover where you can make a meaningful difference today.</p>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium border ${
            isSuccess ? 'bg-[#A8E6CF]/20 text-gray-800 border-[#A8E6CF]' : 'bg-red-50 text-red-600 border-red-100'
          }`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-[#A8E6CF]/30 text-gray-700 rounded-full text-xs font-semibold">{event.category}</span>
                  <span className="text-xs text-gray-400">{event.location}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-400 mb-4">By: {event.organization}</p>
                <p className="text-xs text-gray-500 line-clamp-3 mb-4">{event.description}</p>
              </div>
              <div className="mt-6 border-t border-gray-50 pt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-600 font-semibold">{event.slotsAvailable} slots left</span>
                  <span className="text-[11px] text-gray-400">{event.duration || "Flexible"}</span>
                </div>
                <button 
                  onClick={() => handleJoin(event._id)}
                  className="text-sm font-bold text-gray-800 bg-[#A8E6CF] hover:bg-[#96d7be] px-4 py-2 rounded-xl transition-all"
                >
                  Join Mission
                </button>
              </div>
            </div>
          ))}
          {events.length === 0 && (
            <p className="text-gray-400 text-sm col-span-full text-center py-12">No upcoming initiatives listed at the moment.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventFeed;