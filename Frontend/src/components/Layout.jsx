import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import { Home, Send, LogOut, Wallet, User as UserIcon } from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Transfer', path: '/transfer', icon: Send },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar sidebar */}
      <div className="hidden md:flex w-64 flex-col fixed inset-y-0 bg-white border-r border-slate-200 z-10 p-4">
        <div className="flex items-center space-x-3 px-2 mb-8 mt-4">
          <div className="bg-violet-600 rounded-xl p-2 shadow-lg shadow-violet-200">
            <Wallet className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-display font-bold text-slate-800 tracking-tight">DhanSetu</span>
        </div>

        <div className="flex-1 space-y-2 mt-4 text-slate-600 font-medium">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-violet-50 text-violet-700 font-semibold'
                    : 'hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-violet-600' : 'text-slate-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto border-t border-slate-100 pt-4 pb-2">
          <div className="flex items-center px-4 mb-4">
            <div className="bg-slate-100 p-2 rounded-full mr-3 text-slate-500">
              <UserIcon className="h-5 w-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate text-slate-800">{user?.name}</p>
              <p className="text-xs truncate text-slate-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors font-medium text-left"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 bg-slate-50 min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 shrink-0 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center space-x-2">
            <div className="bg-violet-600 rounded-lg p-1.5 shadow-md">
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-display font-bold">DhanSetu</span>
          </div>
          <button onClick={logout} className="text-slate-500 hover:text-red-500 p-2"><LogOut className="w-5 h-5"/></button>
        </header>

        <main className="p-4 sm:p-8 md:p-10 lg:p-12 max-w-7xl mx-auto h-full relative">
          {children}
        </main>
      </div>

      {/* Mobile nav bottom */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 z-20 flex justify-around p-3 pb-safe">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center p-2 ${
                isActive ? 'text-violet-600' : 'text-slate-400'
              }`}
            >
              <Icon className="h-6 w-6 mb-1" />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Layout;
