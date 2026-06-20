import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [joinedEvents, setJoinedEvents] = useState([]);
  
  // 📍 DYNAMIC: Pull session details straight out of localStorage variables
  const currentUserId = localStorage.getItem('userId');
  const userName = localStorage.getItem('fullName') || 'Guest Volunteer';
  const userEmail = localStorage.getItem('email') || 'Logged-In User';

  // Fetch only events this specific user has registered for
  useEffect(() => {
    if (!currentUserId) return;

    fetch(`http://localhost:5000/api/v1/events/joined/${currentUserId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setJoinedEvents(data.data);
        }
      })
      .catch(err => console.error("Error fetching joined events:", err));
  }, [currentUserId]);

  // Handle canceling registration
  const handleCancel = async (eventId) => {
    try {
      const response = await fetch('http://localhost:5000/api/v1/events/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, userId: currentUserId })
      });
      const data = await response.json();

      if (data.success) {
        // Remove from UI state list instantly
        setJoinedEvents(joinedEvents.filter(ev => ev._id !== eventId));
      }
    } catch (err) {
      console.error("Error canceling participation:", err);
    }
  };

  return (
    <div className="py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Profile Card Header Displaying Live Session Values */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xs flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#A8E6CF] to-[#FFD3B6]"></div>
          <div className="w-24 h-24 rounded-full bg-[#FFD3B6] flex items-center justify-center text-3xl font-bold text-gray-700 select-none">
            {userName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800">{userName}</h2>
            <p className="text-sm text-gray-400 mt-1">{userEmail}</p>
            <div className="mt-2 flex gap-2 justify-center md:justify-start">
              <span className="text-[11px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-500">
                {localStorage.getItem('role') || 'User'}
              </span>
            </div>
          </div>
        </div>

        {/* User Enrolled Missions */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">Your Registered Initiatives</h3>
          
          {!currentUserId ? (
            <p className="text-sm text-gray-400 bg-white p-6 rounded-2xl border border-gray-50 text-center">Please sign in to view your activity history.</p>
          ) : joinedEvents.length === 0 ? (
            <p className="text-sm text-gray-400 bg-white p-6 rounded-2xl border border-gray-50 text-center">You haven't committed to any active missions yet.</p>
          ) : (
            <div className="space-y-4">
              {joinedEvents.map(event => (
                <div key={event._id} className="bg-white border border-gray-100 p-5 rounded-2xl flex justify-between items-center shadow-xs hover:shadow-sm transition-all">
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{event.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{event.organization} • {event.location}</p>
                  </div>
                  <button 
                    onClick={() => handleCancel(event._id)}
                    className="text-xs font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-xl transition-all"
                  >
                    Cancel Spot
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Profile;