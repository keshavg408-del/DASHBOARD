import React, { useEffect, useState } from 'react';
import {
  Receipt,
  Plus,
  Search,
  Download,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { TableSkeleton } from '../components/ui/Skeleton';
import { DataService } from '../services/dataService';
import { TransactionRecord, PaymentStatus, PlanTier } from '../types/dashboard';

interface OrdersPageProps {
  onShowToast: (title: string, type: 'success' | 'info' | 'error') => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({ onShowToast }) => {
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [planFilter, setPlanFilter] = useState<string>('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<TransactionRecord | null>(null);
  const [deletingTx, setDeletingTx] = useState<TransactionRecord | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    amount: 4900,
    status: 'Paid' as PaymentStatus,
    plan: 'Pro Tier' as PlanTier,
    payment_method: 'Credit Card',
  });

  const loadTransactions = async () => {
    setLoading(true);
    const data = await DataService.getTransactions();
    setTransactions(data);
    setLoading(false);
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch = t.customer_name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesPlan = planFilter === 'All' || t.plan === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredTransactions.length / pageSize) || 1;
  const paginatedTransactions = filteredTransactions.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customer_name || !formData.email) return;

    await DataService.addTransaction({
      customer_name: formData.customer_name,
      email: formData.email,
      amount: Number(formData.amount),
      status: formData.status,
      plan: formData.plan,
      payment_method: formData.payment_method,
    });

    onShowToast(`Created order for ${formData.customer_name} (₹${formData.amount})`, 'success');
    setIsAddOpen(false);
    resetForm();
    loadTransactions();
  };

  const handleUpdateTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTx) return;

    await DataService.updateTransaction(editingTx.id, {
      customer_name: formData.customer_name,
      email: formData.email,
      amount: Number(formData.amount),
      status: formData.status,
      plan: formData.plan,
      payment_method: formData.payment_method,
    });

    onShowToast(`Updated order record ${editingTx.id}`, 'success');
    setEditingTx(null);
    resetForm();
    loadTransactions();
  };

  const handleDeleteTransaction = async () => {
    if (!deletingTx) return;
    await DataService.deleteTransaction(deletingTx.id);
    onShowToast(`Deleted transaction record ${deletingTx.id}`, 'info');
    setDeletingTx(null);
    loadTransactions();
  };

  const openEditModal = (t: TransactionRecord) => {
    setEditingTx(t);
    setFormData({
      customer_name: t.customer_name,
      email: t.email,
      amount: t.amount,
      status: t.status,
      plan: t.plan,
      payment_method: t.payment_method,
    });
  };

  const resetForm = () => {
    setFormData({
      customer_name: '',
      email: '',
      amount: 4900,
      status: 'Paid',
      plan: 'Pro Tier',
      payment_method: 'Credit Card',
    });
  };

  const exportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + ["Transaction ID,Customer,Email,Amount(INR),Status,Plan,Payment Method,Date"].join(",") + "\n"
      + transactions.map(t => `"${t.id}","${t.customer_name}","${t.email}","₹${t.amount}","${t.status}","${t.plan}","${t.payment_method}","${t.created_at}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nova_orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('Exported transaction ledger to CSV', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-brand-500/20 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Orders & Revenue Transactions (₹ INR)
          </h2>
          <p className="text-xs text-slate-400">
            Monitor customer payments, subscription billing tiers, and refund logs in Indian Rupees (₹).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV} leftIcon={<Download className="w-4 h-4" />}>
            Export Ledger
          </Button>
          <Button variant="primary" size="sm" onClick={() => { resetForm(); setIsAddOpen(true); }} leftIcon={<Plus className="w-4 h-4" />}>
            New Order
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-80">
            <Input
              placeholder="Search by customer, invoice or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Select
              value={planFilter}
              onChange={(e) => { setPlanFilter(e.target.value); setCurrentPage(1); }}
              options={[
                { label: 'Plan: All', value: 'All' },
                { label: 'Enterprise', value: 'Enterprise' },
                { label: 'Pro Tier', value: 'Pro Tier' },
                { label: 'Starter', value: 'Starter' },
              ]}
            />

            <Select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              options={[
                { label: 'Status: All', value: 'All' },
                { label: 'Paid', value: 'Paid' },
                { label: 'Pending', value: 'Pending' },
                { label: 'Failed', value: 'Failed' },
                { label: 'Refunded', value: 'Refunded' },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        {loading ? (
          <TableSkeleton rows={5} />
        ) : filteredTransactions.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <Receipt className="w-10 h-10 mx-auto opacity-30" />
            <p className="text-sm font-semibold">No order transactions found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-500/15 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/50">
                    <th className="py-3.5 px-6">Transaction ID</th>
                    <th className="py-3.5 px-6">Customer</th>
                    <th className="py-3.5 px-6">Plan Tier</th>
                    <th className="py-3.5 px-6">Amount (₹)</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6">Method</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-500/10 text-xs">
                  {paginatedTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-brand-500/10 transition-colors">
                      <td className="py-3.5 px-6 font-mono text-[11px] text-brand-400 font-bold">
                        {t.id}
                      </td>
                      <td className="py-3.5 px-6">
                        <div>
                          <p className="font-bold text-white">{t.customer_name}</p>
                          <p className="text-[11px] text-slate-400">{t.email}</p>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <Badge variant={t.plan === 'Enterprise' ? 'purple' : t.plan === 'Pro Tier' ? 'info' : 'neutral'} size="sm">
                          {t.plan}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-6 font-mono font-bold text-emerald-400">
                        ₹{Number(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-6">
                        <Badge variant={t.status === 'Paid' ? 'success' : t.status === 'Pending' ? 'warning' : 'error'} size="sm" dot>
                          {t.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-6 text-slate-400 font-medium">{t.payment_method}</td>
                      <td className="py-3.5 px-6 text-right space-x-1">
                        <button
                          onClick={() => openEditModal(t)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-400 hover:bg-brand-500/10 transition-colors"
                          title="Edit Transaction"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingTx(t)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete Order"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 border-t border-brand-500/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <span>Showing</span>
                <span className="font-bold text-white">
                  {filteredTransactions.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                </span>
                <span>to</span>
                <span className="font-bold text-white">
                  {Math.min(currentPage * pageSize, filteredTransactions.length)}
                </span>
                <span>of</span>
                <span className="font-bold text-white">{filteredTransactions.length} orders</span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  leftIcon={<ChevronLeft className="w-4 h-4" />}
                >
                  Previous
                </Button>
                <span className="px-3 py-1 font-mono font-bold text-brand-400 bg-brand-500/15 rounded-lg border border-brand-500/30">
                  Page {currentPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Add Order Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Record New Transaction" subtitle="Add record to Supabase transactions table">
        <form onSubmit={handleAddTransaction} className="space-y-4">
          <Input label="Customer / Organization Name" placeholder="Acme India Pvt Ltd" value={formData.customer_name} onChange={e => setFormData({ ...formData, customer_name: e.target.value })} required />
          <Input label="Billing Email" type="email" placeholder="billing@acme.in" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Amount (₹ INR)" type="number" step="0.01" value={formData.amount} onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })} required leftIcon={<IndianRupee className="w-4 h-4 text-emerald-400" />} />
            <Select label="Plan Tier" value={formData.plan} onChange={e => setFormData({ ...formData, plan: e.target.value as PlanTier })} options={[
              { label: 'Enterprise', value: 'Enterprise' },
              { label: 'Pro Tier', value: 'Pro Tier' },
              { label: 'Starter', value: 'Starter' },
            ]} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as PaymentStatus })} options={[
              { label: 'Paid', value: 'Paid' },
              { label: 'Pending', value: 'Pending' },
              { label: 'Failed', value: 'Failed' },
              { label: 'Refunded', value: 'Refunded' },
            ]} />
            <Select label="Payment Method" value={formData.payment_method} onChange={e => setFormData({ ...formData, payment_method: e.target.value })} options={[
              { label: 'UPI / Razorpay', value: 'UPI / Razorpay' },
              { label: 'Credit Card', value: 'Credit Card' },
              { label: 'Stripe', value: 'Stripe' },
              { label: 'Bank Wire', value: 'Bank Wire' },
              { label: 'Net Banking', value: 'Net Banking' },
            ]} />
          </div>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Record Order</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Order Modal */}
      <Modal isOpen={!!editingTx} onClose={() => setEditingTx(null)} title="Edit Order Details" subtitle={`Updating record ${editingTx?.id}`}>
        <form onSubmit={handleUpdateTransaction} className="space-y-4">
          <Input label="Customer Name" value={formData.customer_name} onChange={e => setFormData({ ...formData, customer_name: e.target.value })} required />
          <Input label="Billing Email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Amount (₹ INR)" type="number" step="0.01" value={formData.amount} onChange={e => setFormData({ ...formData, amount: Number(e.target.value) })} required leftIcon={<IndianRupee className="w-4 h-4 text-emerald-400" />} />
            <Select label="Plan Tier" value={formData.plan} onChange={e => setFormData({ ...formData, plan: e.target.value as PlanTier })} options={[
              { label: 'Enterprise', value: 'Enterprise' },
              { label: 'Pro Tier', value: 'Pro Tier' },
              { label: 'Starter', value: 'Starter' },
            ]} />
          </div>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setEditingTx(null)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Order Modal */}
      <Modal isOpen={!!deletingTx} onClose={() => setDeletingTx(null)} title="Delete Order Record" subtitle="Confirm deletion">
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Are you sure you want to delete order <span className="font-bold text-rose-400">{deletingTx?.id}</span> for <span className="font-bold text-white">{deletingTx?.customer_name}</span>?
          </p>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button variant="ghost" onClick={() => setDeletingTx(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteTransaction}>Delete Order</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
