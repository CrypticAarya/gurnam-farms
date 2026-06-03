import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Download,
  Users,
  MessageCircle,
  ChevronRight,
  X,
  LogOut,
  LayoutDashboard,
  Filter,
  ExternalLink,
  Trash2,
  UserCheck,
  CreditCard,
  MapPin,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import {
  fetchWaitlist,
  deleteWaitlistEntry,
  updateWaitlistEntry,
  downloadWaitlistCsv,
  computeAnalytics,
} from '../services/waitlistService';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import StatusTracker from '../components/StatusTracker';
import Spinner from '../components/common/Spinner';
import SEO from '../components/common/SEO';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const [waitingList, setWaitingList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [seasonFilter, setSeasonFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchWaitlist({
        search: searchTerm,
        season: seasonFilter,
        statusFilter,
      });
      setWaitingList(data);
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, seasonFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => fetchData(), 300);
    return () => clearTimeout(timer);
  }, [fetchData]);

  const openCustomer = (user) => {
    setSelectedUser(user);
    setEditNotes(user.notes || '');
  };

  const analytics = computeAnalytics(waitingList);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    try {
      await deleteWaitlistEntry(id);
      toast.success('Customer deleted');
      setSelectedUser(null);
      setWaitingList((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error(error.message || 'Failed to delete');
    }
  };

  const handleStatusToggle = async (field, value) => {
    if (!selectedUser) return;
    try {
      const updated = await updateWaitlistEntry(selectedUser.id, { [field]: value });
      setSelectedUser(updated);
      setWaitingList((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    } catch (error) {
      toast.error(error.message || 'Failed to update status');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedUser) return;
    setSaving(true);
    try {
      const updated = await updateWaitlistEntry(selectedUser.id, { notes: editNotes });
      setSelectedUser(updated);
      setWaitingList((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      toast.success('Notes saved');
    } catch (error) {
      toast.error(error.message || 'Failed to save notes');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    setExporting(true);
    try {
      downloadWaitlistCsv(
        waitingList,
        `gurnam-customers-${new Date().toISOString().slice(0, 10)}.csv`
      );
      toast.success('CSV downloaded');
    } catch {
      toast.error('Export failed');
    } finally {
      setExporting(false);
    }
  };

  const whatsappHref = selectedUser
    ? buildWhatsAppUrl(selectedUser.whatsapp_number || selectedUser.phone_number)
    : null;

  if (loading && waitingList.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-gray">
        <Spinner size="lg" color="farm-green" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-gray flex flex-col md:flex-row overflow-hidden font-sans">
      <SEO title="Admin Dashboard | Gurnam Farms" />

      <aside className="w-full md:w-72 bg-white border-r border-gray-100 flex flex-col sticky top-0 h-screen z-20">
        <div className="p-8 border-b border-gray-100 flex items-center">
          <div className="w-10 h-10 bg-farm-green rounded-xl flex items-center justify-center mr-4">
            <span className="text-white font-bold text-xl font-heading">G</span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-charcoal tracking-tight">Gurnam Farms</h2>
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase mt-1">Admin Portal</p>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <a
            href="#dashboard-overview"
            className="flex items-center w-full px-4 py-3 bg-light-green/10 text-farm-green rounded-xl font-semibold"
          >
            <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
          </a>
          <a
            href="#registrations"
            className="flex items-center w-full px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-charcoal rounded-xl font-semibold"
          >
            <Users className="w-5 h-5 mr-3" /> Customers
          </a>
          <Link
            to="/"
            className="flex items-center px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-charcoal rounded-xl font-semibold"
          >
            <ExternalLink className="w-5 h-5 mr-3" /> View Website
          </Link>
        </nav>

        <div className="p-6 border-t border-gray-100">
          <button
            type="button"
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl font-semibold transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" /> Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 h-screen overflow-y-auto custom-scrollbar p-6 lg:p-10">
        <div id="dashboard-overview" className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-charcoal mb-1">Overview</h1>
              <p className="text-gray-500 font-light">Customer pipeline and harvest subscriptions.</p>
            </div>
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting || waitingList.length === 0}
              className="flex items-center px-6 py-3 bg-charcoal text-white rounded-full hover:bg-farm-green transition-colors font-medium shadow-sm disabled:opacity-60"
            >
              <Download className="w-4 h-4 mr-2" />
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCard icon={Users} label="Total Customers" value={analytics.total} />
            <StatCard icon={Sparkles} label="New Leads" value={analytics.newLeads} />
            <StatCard icon={MessageCircle} label="Contacted" value={analytics.contacted} />
            <StatCard icon={CreditCard} label="Payment Received" value={analytics.paymentReceived} />
            <StatCard icon={MapPin} label="Land Allotted" value={analytics.landAllotted} />
            <StatCard icon={UserCheck} label="Active Customers" value={analytics.activeCustomers} />
            <StatCard icon={Trash2} label="Cancelled" value={analytics.cancelled} />
          </div>

          <div id="registrations" className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 md:p-8 border-b border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <h2 className="text-xl font-bold text-charcoal">All Customers</h2>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto flex-wrap">
                <div className="flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200 w-full sm:w-64">
                  <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search name, phone, email..."
                    className="bg-transparent border-none outline-none w-full text-sm font-medium text-charcoal"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200 w-full sm:w-44">
                  <Filter className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                  <select
                    value={seasonFilter}
                    onChange={(e) => setSeasonFilter(e.target.value)}
                    className="bg-transparent border-none outline-none w-full text-sm font-medium text-charcoal cursor-pointer"
                  >
                    <option value="">All seasons</option>
                    <option value="Winter Harvest">Winter</option>
                    <option value="Summer Harvest">Summer</option>
                  </select>
                </div>
                <div className="flex items-center bg-gray-50 rounded-full px-4 py-2 border border-gray-200 w-full sm:w-48">
                  <Filter className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-transparent border-none outline-none w-full text-sm font-medium text-charcoal cursor-pointer"
                  >
                    <option value="">All statuses</option>
                    <option value="new">New leads</option>
                    <option value="contacted">Contacted</option>
                    <option value="payment_received">Payment received</option>
                    <option value="land_allotted">Land allotted</option>
                    <option value="welcome_sent">Welcome sent</option>
                    <option value="first_delivery">First delivery</option>
                    <option value="second_delivery">Second delivery</option>
                    <option value="third_delivery">Third delivery</option>
                    <option value="active_customer">Active customers</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="premium-table">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">Customer</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">Contact</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">WhatsApp</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">Season</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {waitingList.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="px-8 py-12 text-center text-gray-500 font-medium">
                        No customers found.
                      </td>
                    </tr>
                  ) : (
                    waitingList.map((user) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-50 transition-colors cursor-pointer group"
                        onClick={() => openCustomer(user)}
                      >
                        <td className="px-6 py-4">
                          <div className="font-bold text-charcoal">{user.full_name}</div>
                          <div className="text-xs text-gray-400 mt-1">{user.area || user.locality || '—'}</div>
                        </td>
                          <td className="px-6 py-4 font-medium text-gray-600">{user.phone_number}</td>
                          <td className="px-6 py-4 font-medium text-gray-600">{user.whatsapp_number || '—'}</td>
                          <td className="px-6 py-4">
                          <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-light-green/10 text-farm-green">
                            {user.season || '—'}
                          </span>
                          </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {user.active_customer
                            ? 'Active'
                            : user.contacted
                              ? 'In progress'
                              : 'New lead'}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <ChevronRight className="w-5 h-5 text-gray-300 inline-block group-hover:text-farm-green" />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selectedUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-40"
              onClick={() => setSelectedUser(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-lg bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100"
            >
              <div className="p-6 flex items-center justify-between border-b border-gray-100 bg-gray-50">
                <h3 className="text-lg font-bold text-charcoal">Customer Details</h3>
                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  className="p-2 bg-white rounded-full text-gray-400 hover:text-charcoal border border-gray-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
                <DetailRow label="Full Name" value={selectedUser.full_name} />
                <DetailRow label="Phone" value={selectedUser.phone_number} />
                <DetailRow label="WhatsApp" value={selectedUser.whatsapp_number} />
                <DetailRow label="Email" value={selectedUser.email} />
                <DetailRow label="Address" value={selectedUser.address} />
                <DetailRow label="Season" value={selectedUser.season} />

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-bold hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Open WhatsApp
                  </a>
                )}

                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-3">Status Tracker</p>
                  <StatusTracker
                    entry={selectedUser}
                    readOnly={false}
                    onToggle={handleStatusToggle}
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-bold mb-2 block">
                    Admin Notes
                  </label>
                  <textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-charcoal text-sm focus:ring-2 focus:ring-farm-green outline-none resize-none"
                    placeholder="Notes visible to customer on their dashboard..."
                  />
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    disabled={saving}
                    className="mt-3 w-full py-3 bg-farm-green text-white rounded-xl font-bold hover:bg-dark-green disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Save Notes'}
                  </button>
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-3">
                <button
                  type="button"
                  onClick={() => handleDelete(selectedUser.id)}
                  className="w-full py-3 bg-white text-red-500 border border-red-200 rounded-xl font-bold flex items-center justify-center hover:bg-red-50"
                >
                  <Trash2 className="w-5 h-5 mr-2" /> Delete Customer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="kpi-card">
    <Icon className="w-5 h-5 text-[var(--color-forest)] mb-3" />
    <p className="text-2xl font-extrabold text-[var(--color-deep-charcoal)]">{value}</p>
    <p className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">{label}</p>
  </div>
);

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between gap-4 py-2 border-b border-gray-50">
    <span className="text-gray-500 shrink-0">{label}</span>
    <span className="font-semibold text-charcoal text-right">{value || '—'}</span>
  </div>
);

export default AdminDashboard;
