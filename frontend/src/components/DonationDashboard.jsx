import React, { useState, useEffect } from 'react';

const DonationDashboard = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [donateAmount, setDonateAmount] = useState('');
  const [activeCampaignId, setActiveCampaignId] = useState(null);
  const [message, setMessage] = useState('');

  const currentUserId = localStorage.getItem('userId');

  useEffect(() => {
    // Reusing standard events, filters for categories needing funding or showcases all
    fetch('http://localhost:5000/api/v1/events')
      .then(res => res.json())
      .then(data => { if (data.success) setCampaigns(data.data); })
      .catch(err => console.error(err));
  }, []);

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!currentUserId) {
      setMessage('Please sign in to donate.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/v1/donations/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId: activeCampaignId, donorId: currentUserId, amount: donateAmount })
      });
      const data = await response.json();

      if (data.success) {
        setMessage('Contribution processed successfully! Thank you.');
        setDonateAmount('');
        setActiveCampaignId(null);
        // Reload dashboard stats
        window.location.reload();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="py-12 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Fundraising Initiatives</h2>
      <p className="text-sm text-gray-400 mb-10">Fuel community drives by contributing financial assets safely.</p>

      {message && <div className="mb-6 p-4 bg-[#A8E6CF]/20 text-gray-800 rounded-xl border border-[#A8E6CF] text-sm">{message}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {campaigns.map(c => (
          <div key={c._id} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold px-2.5 py-1 bg-[#FFD3B6]/30 text-gray-700 rounded-md uppercase tracking-wider">{c.category}</span>
              <h3 className="text-xl font-bold text-gray-800 mt-3">{c.title}</h3>
              <p className="text-sm text-gray-400 mt-1">Organized by: {c.organization}</p>
              <div className="my-4 bg-gray-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#A8E6CF] h-full transition-all duration-500" style={{ width: `${Math.min(((c.amountRaised || 0) / 5000) * 100, 100)}%` }}></div>
              </div>
              <p className="text-xs font-semibold text-gray-500">Raised: ${c.amountRaised || 0} / Target: $5000</p>
            </div>

            <button 
              onClick={() => setActiveCampaignId(c._id)}
              className="mt-6 w-full py-2.5 bg-gray-800 hover:bg-gray-900 text-white font-bold text-sm rounded-xl transition-all"
            >
              Contribute Funds
            </button>
          </div>
        ))}
      </div>

      {/* Modern Pop-up Modal Form */}
      {activeCampaignId && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-sm w-full p-8 rounded-2xl border border-gray-100 shadow-md">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Enter Amount</h3>
            <form onSubmit={handleDonate} className="space-y-4">
              <input 
                type="number" required min="1" placeholder="Amount ($)" value={donateAmount} onChange={(e) => setDonateAmount(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800"
              />
              <div className="flex gap-3">
                <button type="button" onClick={() => setActiveCampaignId(null)} className="w-1/2 py-2.5 bg-gray-100 rounded-xl text-gray-600 text-sm font-semibold">Cancel</button>
                <button type="submit" className="w-1/2 py-2.5 bg-[#A8E6CF] rounded-xl text-gray-800 text-sm font-bold">Pay</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationDashboard;