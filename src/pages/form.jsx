import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  Mail,
  Phone,
  Send,
  Shield
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CompleteAuthForm({ setUser }) {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState('email');
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    role: '',
    email: '',
    phone: '',
    password: '',
    otp: ''
  });

  const roles = [
    { value: '', label: 'Select your role...' },
    { value: 'Municipal Commissioner', label: 'Municipal Commissioner' },
    { value: 'Zonal Officer', label: 'Zonal Officer' },
    { value: 'Executive Engineer', label: 'Executive Engineer' },
    { value: 'Junior Engineer', label: 'Junior Engineer' },
    { value: 'Applicant / Utility Agency', label: 'Applicant / Utility Agency' },
    { value: 'System Administrator', label: 'System Administrator' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[6-9]\d{9}$/.test(phone);
  };

  const handleSendOTP = () => {
    setError('');

    if (loginMethod === 'email' && !validateEmail(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (loginMethod === 'phone' && !validatePhone(formData.phone)) {
      setError('Please enter a valid 10-digit mobile number starting with 6-9');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setOtpSent(true);
      setSuccess(`OTP sent successfully to your ${loginMethod}!`);
      setLoading(false);

      console.log({
        action: 'send_otp',
        method: loginMethod,
        recipient: loginMethod === 'email' ? formData.email : formData.phone,
        timestamp: new Date().toISOString()
      });
    }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // ✅ Clean pooled payload
    const submissionData = {
      role: formData.role,
      loginMethod,
      authType: otpSent ? 'OTP' : 'Password',
      email: loginMethod === 'email' ? formData.email : null,
      phone: loginMethod === 'phone' ? formData.phone : null,
      password: otpSent ? null : formData.password,
      otp: otpSent ? formData.otp : null
    };

    try {
      // ✅ MOCK API (shows payload in Network tab)
      await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(submissionData)
      });

      setSuccess("Login successful! Redirecting...");

      // ✅ Set user (optional, same as earlier)
      if (setUser) {
        setUser({
          role: formData.role,
          email: formData.email,
          phone: formData.phone
        });
      }

      // ✅ ROLE-BASED REDIRECT (same behavior as before)
      setTimeout(() => {
        if (formData.role === 'Municipal Commissioner') {
          navigate('/municipal-dashboard');
        } else if (formData.role === 'Applicant / Utility Agency') {
          navigate('/applicant-dashboard');
        } else if (formData.role === 'Zonal Officer') {
          navigate('/zone-dashboard');
        } else {
          navigate('/dashboard'); // fallback
        }
      }, 1000);

    } catch (err) {
      setError("Something went wrong while submitting data");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-orange-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-300 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/98 backdrop-blur-xl rounded-3xl shadow-2xl p-7 border border-orange-100/50"
        >
          {/* Header Section */}
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl w-16 h-16 flex items-center justify-center shadow-xl">
              <span className="text-white text-2xl font-bold">MC</span>
            </div>
          </div>

          <div className="text-center mb-5">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              NOC Management Portal
            </h1>
            <p className="text-sm text-gray-600">Meerut Municipal Corporation</p>
          </div>

          {/* Alert Messages */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded-xl flex items-start gap-2.5 shadow-sm"
              >
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-700 font-medium">{error}</p>
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 bg-green-50 border-l-4 border-green-500 rounded-xl flex items-start gap-2.5 shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-green-700 font-medium">{success}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-orange-600" />
                Select Your Role <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-50 focus:border-orange-500 text-sm font-medium appearance-none bg-white cursor-pointer transition-all hover:border-gray-300"
                >
                  {roles.map(role => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Authentication Method Toggle */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Authentication Method
              </label>
              <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod('email');
                    setOtpSent(false);
                    setError('');
                  }}
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-1.5 ${loginMethod === 'email'
                    ? 'bg-white text-orange-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  <Mail className="w-4 h-4" />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod('phone');
                    setOtpSent(false);
                    setError('');
                  }}
                  className={`flex-1 py-2 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-1.5 ${loginMethod === 'phone'
                    ? 'bg-white text-orange-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  <Phone className="w-4 h-4" />
                  Mobile
                </button>
              </div>
            </div>

            {/* Email or Phone Input */}
            <AnimatePresence mode="wait">
              {loginMethod === 'email' ? (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-orange-600" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm transition-all hover:border-gray-300"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-orange-600" />
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center px-3 border-2 border-gray-200 rounded-xl bg-gray-50">
                      <span className="text-sm font-semibold text-gray-700">+91</span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="flex-1 px-3.5 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-50 focus:border-orange-500 text-sm transition-all hover:border-gray-300"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Password or OTP */}
            <AnimatePresence mode="wait">
              {!otpSent ? (
                <motion.div
                  key="password"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-orange-600" />
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Enter your password"
                      className="w-full px-3.5 py-2.5 pr-11 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-50 text-sm transition-all hover:border-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-orange-600" />
                    Enter OTP <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleInputChange}
                    placeholder="6-digit OTP"
                    maxLength={6}
                    className="w-full px-3.5 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-center text-xl font-bold tracking-[0.4em] transition-all hover:border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="mt-2 text-xs text-orange-600 hover:text-orange-700 font-semibold transition-colors flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Resend OTP
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Send OTP Button */}
            {!otpSent && (
              <button
                type="button"
                onClick={handleSendOTP}
                disabled={loading || (!formData.email && !formData.phone)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all duration-300 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-gray-300"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send OTP to {loginMethod === 'email' ? 'Email' : 'Mobile'}</span>
                  </>
                )}
              </button>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Login to Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-center text-xs text-gray-600">
              Need help?{' '}
              <a href="/support" className="text-orange-600 hover:text-orange-700 font-semibold transition-colors">
                Contact Support
              </a>
            </p>
          </div>
        </motion.div>

        {/* Terms */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-gray-500 mt-4"
        >
          By continuing, you agree to our{' '}
          <a href="/terms" className="text-orange-600 font-semibold hover:text-orange-700 transition-colors">
            Terms
          </a>
          {' & '}
          <a href="/privacy" className="text-orange-600 font-semibold hover:text-orange-700 transition-colors">
            Privacy Policy
          </a>
        </motion.p>
      </motion.div>
    </div>
  );
}