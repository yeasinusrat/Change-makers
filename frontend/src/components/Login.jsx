import React, { useState } from 'react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'User' });
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setMessage('Access granted! Secure token authorized.');
        // Save auth details to local storage
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user.id);
        localStorage.setItem('role', data.user.role);
        localStorage.setItem('fullName', data.user.fullName);
        
        // Refresh page after 1 second to update navbar state
        setTimeout(() => window.location.reload(), 1000);
      } else {
        setIsSuccess(false);
        setMessage(data.message || 'Invalid email, password, or role.');
      }
    } catch (err) {
      console.error("Login failure:", err);
      setIsSuccess(false);
      setMessage('Network connection error.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <div className="bg-white p-10 rounded-2xl shadow-xs border border-gray-100 max-w-md w-full">
        <h2 className="text-3xl font-semibold text-gray-800 text-center mb-2">Welcome Back</h2>
        <p className="text-sm text-gray-400 text-center mb-8">Join the change-making movement today.</p>

        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-medium border ${
            isSuccess ? 'bg-[#A8E6CF]/20 text-gray-800 border-[#A8E6CF]' : 'bg-red-50 text-red-600 border-red-100'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex bg-gray-100 p-1 rounded-xl justify-between mb-4">
            {['User', 'Admin'].map((roleType) => (
              <button
                type="button" key={roleType}
                onClick={() => setFormData({ ...formData, role: roleType })}
                className={`w-1/2 py-2 text-sm font-medium rounded-lg transition-all ${
                  formData.role === roleType ? 'bg-white text-gray-800 shadow-xs' : 'text-gray-400'
                }`}
              >
                {roleType}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Email</label>
            <input 
              type="email" name="email" required value={formData.email} onChange={handleChange}
              placeholder="hello@changemakers.org" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" 
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" name="password" required value={formData.password} onChange={handleChange}
              placeholder="••••••••" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#A8E6CF] focus:outline-none bg-white text-gray-800" 
            />
          </div>

          <button type="submit" className="w-full py-3 mt-4 bg-[#A8E6CF] text-gray-800 font-semibold rounded-xl hover:bg-[#97d8c0] transition-all">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;