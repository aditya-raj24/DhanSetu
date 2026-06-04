import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Plus, CreditCard, ChevronRight, TrendingUp, RefreshCw, Loader2, ArrowUpRight, Send, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TransactionHistory = ({ accountId }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/account/history/${accountId}`);
        setHistory(res.data.history || []);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };
    if (accountId) fetchHistory();
  }, [accountId]);

  if (loading) return <div className="p-8 text-center text-slate-500"><Loader2 className="w-6 h-6 animate-spin mx-auto"/></div>;
  if (history.length === 0) return <div className="p-8 text-center text-slate-500">No transactions yet.</div>;

  return (
    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
      {history.map((entry) => {
        const isCredit = entry.type === 'CREDIT';
        // For DEBIT: money went to toAccount user; For CREDIT: money came from fromAccount user
        const counterparty = isCredit
          ? entry.transaction?.fromAccount?.userId
          : entry.transaction?.toAccount?.userId;
        const counterpartyName = counterparty?.name || 'Unknown User';

        return (
          <div key={entry._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-violet-100 transition-colors">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${isCredit ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                {isCredit ? <ArrowDownRight className="w-5 h-5"/> : <ArrowUpRight className="w-5 h-5"/>}
              </div>
              <div>
                <p className="font-semibold text-slate-800">{isCredit ? 'Received Funds' : 'Transfer Sent'}</p>
                <p className="text-sm text-slate-600">
                  {isCredit ? 'From: ' : 'To: '}
                  <span className="font-medium text-violet-600">{counterpartyName}</span>
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {new Date(entry.createdAt || entry.transaction?.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} • {new Date(entry.createdAt || entry.transaction?.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </p>
              </div>
            </div>
            <div className={`font-display font-bold text-lg ${isCredit ? 'text-emerald-600' : 'text-slate-800'}`}>
              {isCredit ? '+' : '-'}₹{entry.amount.toFixed(2)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const AccountCard = ({ account, onRefresh }) => {
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const fetchBalance = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/account/balance/${account._id}`);
      setBalance(res.data.balance);
    } catch (error) {
      console.error("Error fetching balance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, [account._id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(account._id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-100 to-fuchsia-100 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110 duration-500"></div>
      
      <div className="flex justify-between items-start mb-8">
        <div>
          <div className="flex items-center space-x-2 text-slate-500 mb-1">
            <CreditCard className="w-4 h-4 text-violet-500" />
            <span className="text-sm font-medium uppercase tracking-wider">Primary Account</span>
          </div>
          <div className="flex items-center space-x-2 mt-2 bg-slate-50 hover:bg-slate-100/80 px-3 py-1.5 rounded-xl border border-slate-100 transition-colors w-fit">
            <span className="text-xs font-mono font-bold text-slate-700 tracking-wider">A/C: {account._id}</span>
            <button 
              onClick={handleCopy}
              className="text-[10px] bg-violet-100 hover:bg-violet-200 text-violet-700 font-semibold px-2 py-0.5 rounded transition-all active:scale-95 cursor-pointer"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
        <button 
          onClick={fetchBalance}
          disabled={loading}
          className="text-slate-400 hover:text-violet-600 transition-colors p-2 bg-slate-50 hover:bg-violet-50 rounded-full cursor-pointer"
          title="Refresh Balance"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div>
        <p className="text-sm text-slate-500 mb-1">Available Balance</p>
        <div className="flex items-baseline space-x-1">
          <span className="text-4xl sm:text-5xl font-display font-bold text-slate-800 tracking-tight">
            {loading ? <span className="text-3xl text-slate-300">...</span> : <span>₹{typeof balance === 'number' ? balance.toFixed(2) : '0.00'}</span>}
          </span>
          <span className="text-lg text-slate-400 font-medium tracking-tighter hidden sm:inline">INR</span>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
        <div className="flex items-center space-x-2 text-sm text-emerald-600 font-medium">
          <TrendingUp className="w-4 h-4" />
          <span>Active</span>
        </div>
        <Link to={`/transfer?accountId=${account._id}`} className="text-violet-600 hover:text-violet-700 text-sm font-semibold flex items-center group-hover:underline">
          Make Transfer
          <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState('');

  const fetchAccounts = async () => {
    try {
      const res = await api.get('/account/');
      setAccounts(res.data.accounts || []);
    } catch (error) {
      console.error("Error fetching accounts", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  useEffect(() => {
    if (accounts.length > 0) {
      if (!selectedAccountId || !accounts.some(acc => acc._id === selectedAccountId)) {
        setSelectedAccountId(accounts[0]._id);
      }
    } else {
      setSelectedAccountId('');
    }
  }, [accounts, selectedAccountId]);

  const handleCreateAccount = async () => {
    setCreating(true);
    try {
      await api.post('/account/');
      fetchAccounts();
    } catch (error) {
      console.error("Error creating account", error);
    } finally {
      setCreating(false);
    }
  };

  return (
    <Layout>
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-2">Overview</h1>
        <p className="text-slate-500">Manage your accounts and view your progress.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-violet-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {accounts.map(acc => (
            <AccountCard key={acc._id} account={acc} onRefresh={fetchAccounts} />
          ))}

          <div 
            onClick={!creating ? handleCreateAccount : undefined}
            className={`border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col justify-center items-center text-center transition-all ${
              creating ? 'bg-slate-50 cursor-wait' : 'hover:bg-slate-50 hover:border-violet-300 hover:shadow-sm cursor-pointer group'
            } min-h-[320px]`}
          >
            {creating ? (
              <Loader2 className="w-10 h-10 animate-spin text-slate-400 mb-4" />
            ) : (
              <div className="bg-slate-100 rounded-full p-4 mb-4 group-hover:bg-violet-100 group-hover:text-violet-600 transition-colors">
                <Plus className="w-8 h-8 text-slate-500 group-hover:text-violet-600 transition-colors" />
              </div>
            )}
            <h3 className="font-display font-bold text-xl text-slate-800 mb-2">
              {creating ? 'Creating Account...' : 'Open New Account'}
            </h3>
            <p className="text-slate-500 text-sm max-w-[200px]">
              Expand your portfolio with a new digital bank account instantly.
            </p>
          </div>
        </div>
      )}

      {/* Quick Actions & Recent activity area */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display font-bold text-xl text-slate-800">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link to="/transfer" className="flex items-center space-x-4 p-4 rounded-2xl border border-slate-100 hover:border-violet-200 hover:bg-violet-50 transition-all group">
              <div className="bg-violet-100 p-3 rounded-xl text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-slate-800">Send Rupee</p>
                <p className="text-xs text-slate-500">Transfer to another account</p>
              </div>
              <ArrowUpRight className="w-5 h-5 ml-auto text-slate-300 group-hover:text-violet-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </Link>
            {/* Add more quick actions if needed */}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
            <h3 className="font-display font-bold text-xl text-slate-800">Recent Transactions</h3>
            {accounts.length > 1 && (
              <select
                value={selectedAccountId}
                onChange={(e) => setSelectedAccountId(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 font-mono font-bold transition-all cursor-pointer"
              >
                {accounts.map(acc => (
                  <option key={acc._id} value={acc._id}>
                    A/C: ...{acc._id.slice(-6)}
                  </option>
                ))}
              </select>
            )}
          </div>
          {selectedAccountId ? (
            <TransactionHistory accountId={selectedAccountId} />
          ) : (
            <div className="text-slate-500 text-sm">Create an account to see history.</div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
