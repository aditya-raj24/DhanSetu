import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Send, AlertCircle, Loader2, CheckCircle2, Coins } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const generateIdempotencyKey = () => {
  return 'id_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
};

const Transaction = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const defaultToAccount = queryParams.get('toAccount') || '';
  const defaultFromAccount = queryParams.get('accountId') || '';

  const [activeTab, setActiveTab] = useState('transfer'); // 'transfer' or 'initial'
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' }); // type: 'success' | 'error'

  const [formData, setFormData] = useState({
    fromAccount: defaultFromAccount,
    toAccount: defaultToAccount,
    amount: '',
  });

  useEffect(() => {
    // Fetch user's accounts to populate fromAccount dropdown
    const fetchAccounts = async () => {
      try {
        const res = await api.get('/account/');
        const userAccounts = res.data.accounts || [];
        setAccounts(userAccounts);
        if (userAccounts.length > 0 && !formData.fromAccount) {
          setFormData(prev => ({ ...prev, fromAccount: userAccounts[0]._id }));
        }
      } catch (err) {
        console.error("Failed to load accounts", err);
      }
    };
    fetchAccounts();
  }, []);

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    
    try {
      if (activeTab === 'transfer') {
        await api.post('/transaction/', {
          ...formData,
          amount: Number(formData.amount),
          idempotencyKey: generateIdempotencyKey()
        });
      } else {
        // Initial funds from system user
        await api.post('/transaction/system/initial-funds', {
          toAccount: formData.toAccount,
          amount: Number(formData.amount),
          idempotencyKey: generateIdempotencyKey()
        });
      }
      setStatus({ type: 'success', message: 'Transaction completed successfully!' });
      setFormData(prev => ({ ...prev, amount: '', toAccount: '' })); // Reset form but keep fromAccount
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Transaction failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-2">Transfer Funds</h1>
          <p className="text-slate-500">Send money instantly across accounts.</p>
        </div>

        <div className="bg-white rounded-3xl p-2 mb-8 shadow-sm border border-slate-100 flex inline-flex w-full overflow-hidden relative z-0">
          <button
            onClick={() => setActiveTab('transfer')}
            className={`flex-1 py-3 px-6 rounded-2xl text-sm font-semibold transition-all z-10 ${
              activeTab === 'transfer' ? 'text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Regular Transfer
          </button>
          <button
            onClick={() => setActiveTab('initial')}
            className={`flex-1 py-3 px-6 rounded-2xl text-sm font-semibold transition-all z-10 ${
              activeTab === 'initial' ? 'text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Add Initial Funds
          </button>
          <div className={`absolute top-2 bottom-2 left-2 w-[calc(50%-0.5rem)] bg-violet-50 rounded-2xl transition-transform duration-300 ease-in-out -z-10 ${activeTab === 'transfer' ? 'translate-x-0' : 'translate-x-[calc(100%+0.5rem)]'}`}></div>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-violet-50 rounded-full blur-3xl opacity-50 -z-10 -translate-y-1/2 translate-x-1/3"></div>
          
          {status.message && (
            <div className={`mb-8 p-4 rounded-xl flex items-start space-x-3 text-sm ${
              status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {status.type === 'success' ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
              <p className="pt-0.5">{status.message}</p>
            </div>
          )}

          <form onSubmit={handleTransfer} className="space-y-6">
            {activeTab === 'transfer' && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 block">From Account</label>
                <div className="relative">
                  <select
                    required
                    value={formData.fromAccount}
                    onChange={(e) => setFormData({ ...formData, fromAccount: e.target.value })}
                    className="block w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors appearance-none outline-none"
                  >
                    <option value="" disabled>Select Source Account</option>
                    {accounts.map(acc => (
                      <option key={acc._id} value={acc._id}>
                        Account •••• {acc._id.slice(-4)}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 block">
                {activeTab === 'transfer' ? 'Destination Account ID' : 'Target Account ID'}
              </label>
              <input
                type="text"
                required
                placeholder="Enter 24-character Account ID"
                value={formData.toAccount}
                onChange={(e) => setFormData({ ...formData, toAccount: e.target.value })}
                className="block w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 block">Amount</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-500 font-semibold">₹</span>
                </div>
                <input
                  type="number"
                  required
                  min="0.01"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="block w-full pl-9 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-lg font-semibold focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-colors outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-8 w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-md shadow-violet-200 text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <Loader2 className="animate-spin h-5 w-5 text-white" />
                  <span>Processing...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Send className="h-5 w-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                  <span>Confirm Transfer</span>
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Transaction;
