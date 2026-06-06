import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Loader2, ArrowRight, Eye, EyeOff, Wallet } from 'lucide-react';

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center items-center px-4 py-12 bg-slate-50 relative overflow-hidden select-none">
      {/* Background soft decorative blur blobs for a premium modern feel */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-violet-100 rounded-full blur-[120px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] opacity-60 pointer-events-none"></div>

      <div className="w-full max-w-[420px] z-10">
        {/* Logo and Brand Name */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-violet-600 rounded-2xl p-3 shadow-lg shadow-violet-200 mb-4 transform hover:scale-105 transition-transform duration-300">
            <Wallet className="h-7 w-7 text-white" />
          </div>
          <span className="text-2xl font-display font-bold text-slate-800 tracking-tight">DhanSetu</span>
          <p className="text-slate-400 text-xs mt-1 font-medium tracking-wide uppercase">Your Wealth Gateway</p>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-100/80">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-display font-bold text-slate-800 tracking-tight">Create an account</h2>
            <p className="text-slate-400 text-sm mt-1.5 font-medium">Start your journey with us today.</p>
          </div>

          {error && (
            <div className="mb-6 bg-rose-50 text-rose-600 p-4 rounded-2xl text-sm border border-rose-100/80 flex items-center shadow-sm">
              <span className="block sm:inline font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider pl-1">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-violet-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 rounded-2xl text-slate-800 placeholder-slate-400/80 focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 outline-none text-[15px]"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider pl-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-violet-500 transition-colors duration-200" />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="off"
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 rounded-2xl text-slate-800 placeholder-slate-400/80 focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 outline-none text-[15px]"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider pl-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-violet-500 transition-colors duration-200" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="off"
                  className="block w-full pl-11 pr-11 py-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200/80 rounded-2xl text-slate-800 placeholder-slate-400/80 focus:bg-white focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 outline-none text-[15px]"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-violet-600 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-[11px] text-slate-400 pl-1 font-medium">Must be at least 8 characters.</p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 w-full flex justify-center items-center py-3.5 px-4 rounded-2xl text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 active:scale-[0.98] transition-all duration-150 disabled:opacity-75 disabled:cursor-not-allowed disabled:active:scale-100 shadow-lg shadow-violet-200/50 hover:shadow-violet-200 cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="animate-spin h-5 w-5 text-white" />
              ) : (
                <span className="flex items-center">
                  Sign up
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-violet-600 hover:text-violet-500 hover:underline transition-colors duration-150 pl-0.5">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

