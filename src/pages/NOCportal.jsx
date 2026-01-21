import React, { useState } from 'react';

export default function NOCPortal() {
  const [formData, setFormData] = useState({
    role: '',
    emailOrMobile: '',
    password: '',
    otp: ''
  });
  const [showOtpField, setShowOtpField] = useState(false);

  const roles = [
    'Admin',
    'Manager',
    'Officer',
    'Clerk',
    'Supervisor'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updatedData = {
      ...formData,
      [name]: value
    };
    setFormData(updatedData);
    console.log('Form Data:', updatedData);
  };

  const handleSendOTP = () => {
    if (!formData.emailOrMobile) {
      alert('Please enter email or mobile number');
      return;
    }
    console.log('Send OTP clicked');
    console.log('Current Form Data:', formData);
    setShowOtpField(true);
    alert('OTP sent to ' + formData.emailOrMobile);
  };

  const handleLogin = () => {
    if (!showOtpField) {
      alert('Please send OTP first');
      return;
    }
    if (!formData.otp) {
      alert('Please enter OTP');
      return;
    }
    console.log('Login submitted');
    console.log('Final Form Data:', formData);
    alert('Login attempt with:\n' + JSON.stringify(formData, null, 2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 p-4">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
            max-height: 0;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            max-height: 200px;
          }
        }
        
        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        
        .slide-down {
          animation: slideDown 0.4s ease-out forwards;
        }
        
        .fade-out {
          animation: fadeOut 0.3s ease-out forwards;
        }
      `}</style>
      
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl w-20 h-20 flex items-center justify-center shadow-lg">
            <span className="text-white text-3xl font-bold">MC</span>
          </div>
        </div>

        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          NOC Management Portal
        </h1>
        <p className="text-center text-gray-600 mb-1">
          Meerut Municipal Corporation
        </p>
        <p className="text-center text-gray-500 text-sm mb-8">
          Login to manage NOC applications
        </p>

        {/* Role Select */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Select Role (Demo)
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
          >
            <option value="">Choose your role</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Email/Mobile Input */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Email / Mobile Number
          </label>
          <input
            type="text"
            name="emailOrMobile"
            value={formData.emailOrMobile}
            onChange={handleInputChange}
            placeholder="Enter email or mobile"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
          />
        </div>

        {/* Password Input */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Enter password"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
          />
        </div>

        {/* OTP Input - Conditionally Rendered with Animation */}
        {showOtpField && (
          <div className="mb-4 slide-down overflow-hidden">
            <label className="block text-gray-700 font-medium mb-2">
              Enter OTP
            </label>
            <input
              type="text"
              name="otp"
              value={formData.otp}
              onChange={handleInputChange}
              placeholder="Enter 6-digit OTP"
              maxLength="6"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-700"
            />
          </div>
        )}

        {/* Send OTP Button - Hidden after OTP is sent */}
        {!showOtpField && (
          <button
            onClick={handleSendOTP}
            className="w-full py-3 mb-4 bg-white border-2 border-orange-500 text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-colors"
          >
            Send OTP
          </button>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-lg font-medium hover:from-orange-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg"
        >
          Login
        </button>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 font-medium mb-1">
            Digital India Initiative
          </p>
          <p className="text-gray-500 text-sm">
            © 2026 Meerut Municipal Corporation
          </p>
        </div>
      </div>
    </div>
  );
}