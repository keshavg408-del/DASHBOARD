import React, { useEffect, useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Download,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { TableSkeleton } from '../components/ui/Skeleton';
import { DataService } from '../services/dataService';
import { UserRecord, UserRole, UserStatus } from '../types/dashboard';

interface UsersPageProps {
  onShowToast: (title: string, type: 'success' | 'info' | 'error') => void;
}

export const UsersPage: React.FC<UsersPageProps> = ({ onShowToast }) => {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Pagination State - 10 per page
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal States
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);
  const [deletingUser, setDeletingUser] = useState<UserRecord | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Developer' as UserRole,
    status: 'Active' as UserStatus,
    location: 'San Francisco, CA',
    avatar: '',
  });

  const loadUsers = async () => {
    setLoading(true);
    const data = await DataService.getUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // Filter & Search Logic
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / pageSize) || 1;
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Add User Handler
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    await DataService.addUser({
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: formData.status,
      location: formData.location,
      avatar: formData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    });

    onShowToast(`Created user account for ${formData.name}`, 'success');
    setIsAddOpen(false);
    resetForm();
    loadUsers();
  };

  // Edit User Handler
  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    await DataService.updateUser(editingUser.id, {
      name: formData.name,
      email: formData.email,
      role: formData.role,
      status: formData.status,
      location: formData.location,
    });

    onShowToast(`Updated user profile for ${formData.name}`, 'success');
    setEditingUser(null);
    resetForm();
    loadUsers();
  };

  // Delete User Handler
  const handleDeleteUser = async () => {
    if (!deletingUser) return;
    await DataService.deleteUser(deletingUser.id);
    onShowToast(`Deleted user record for ${deletingUser.name}`, 'info');
    setDeletingUser(null);
    loadUsers();
  };

  const openEditModal = (u: UserRecord) => {
    setEditingUser(u);
    setFormData({
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      location: u.location || '',
      avatar: u.avatar || '',
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      role: 'Developer',
      status: 'Active',
      location: 'San Francisco, CA',
      avatar: '',
    });
  };

  const exportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + ["Name,Email,Role,Status,Location,Joined"].join(",") + "\n"
      + users.map(u => `"${u.name}","${u.email}","${u.role}","${u.status}","${u.location || ''}","${u.created_at}"`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nova_users_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('Exported users dataset to CSV', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-brand-500/20 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            User Accounts & Roles ({users.length} Total Members)
          </h2>
          <p className="text-xs text-slate-400">
            Create, update, search, filter, and manage members connected to Supabase.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV} leftIcon={<Download className="w-4 h-4" />}>
            Export CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => { resetForm(); setIsAddOpen(true); }} leftIcon={<Plus className="w-4 h-4" />}>
            Add User
          </Button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-80">
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
              options={[
                { label: 'Role: All', value: 'All' },
                { label: 'Admin', value: 'Admin' },
                { label: 'Developer', value: 'Developer' },
                { label: 'Designer', value: 'Designer' },
                { label: 'Manager', value: 'Manager' },
                { label: 'Member', value: 'Member' },
              ]}
            />

            <Select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              options={[
                { label: 'Status: All', value: 'All' },
                { label: 'Active', value: 'Active' },
                { label: 'Pending', value: 'Pending' },
                { label: 'Inactive', value: 'Inactive' },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        {loading ? (
          <TableSkeleton rows={5} />
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-3">
            <Users className="w-10 h-10 mx-auto opacity-30" />
            <p className="text-sm font-semibold">No users matching search filters</p>
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setRoleFilter('All'); setStatusFilter('All'); }}>
              Reset Filters
            </Button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-500/15 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-950/50">
                    <th className="py-3.5 px-6">Member Name</th>
                    <th className="py-3.5 px-6">Role</th>
                    <th className="py-3.5 px-6">Status</th>
                    <th className="py-3.5 px-6">Location</th>
                    <th className="py-3.5 px-6">Created</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-500/10 text-xs">
                  {paginatedUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-brand-500/10 transition-colors">
                      <td className="py-3.5 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                            alt={u.name}
                            className="w-9 h-9 rounded-xl object-cover ring-1 ring-brand-500/30"
                          />
                          <div>
                            <p className="font-bold text-white">{u.name}</p>
                            <p className="text-[11px] text-slate-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-6">
                        <Badge variant={u.role === 'Admin' ? 'purple' : u.role === 'Developer' ? 'info' : 'neutral'} size="sm">
                          {u.role}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-6">
                        <Badge variant={u.status === 'Active' ? 'success' : u.status === 'Pending' ? 'warning' : 'error'} size="sm" dot>
                          {u.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-6 text-slate-400 font-medium">{u.location || 'Remote'}</td>
                      <td className="py-3.5 px-6 text-slate-400 font-mono text-[11px]">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-6 text-right space-x-1">
                        <button
                          onClick={() => openEditModal(u)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-400 hover:bg-brand-500/10 transition-colors"
                          title="Edit User"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeletingUser(u)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title="Delete User"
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
                  {filteredUsers.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                </span>
                <span>to</span>
                <span className="font-bold text-white">
                  {Math.min(currentPage * pageSize, filteredUsers.length)}
                </span>
                <span>of</span>
                <span className="font-bold text-white">{filteredUsers.length} users</span>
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

      {/* Add User Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add New Member Account" subtitle="Create record in Supabase users table">
        <form onSubmit={handleAddUser} className="space-y-4">
          <Input label="Full Name" placeholder="Keshav Gupta" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
          <Input label="Email Address" type="email" placeholder="keshav.gupta@nova.io" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Role" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value as UserRole })} options={[
              { label: 'Admin', value: 'Admin' },
              { label: 'Developer', value: 'Developer' },
              { label: 'Designer', value: 'Designer' },
              { label: 'Manager', value: 'Manager' },
              { label: 'Member', value: 'Member' },
            ]} />
            <Select label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as UserStatus })} options={[
              { label: 'Active', value: 'Active' },
              { label: 'Pending', value: 'Pending' },
              { label: 'Inactive', value: 'Inactive' },
            ]} />
          </div>
          <Input label="Location" placeholder="San Francisco, CA" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create User</Button>
          </div>
        </form>
      </Modal>

      {/* Edit User Modal */}
      <Modal isOpen={!!editingUser} onClose={() => setEditingUser(null)} title="Edit Member Profile" subtitle={`Modifying record ${editingUser?.id}`}>
        <form onSubmit={handleUpdateUser} className="space-y-4">
          <Input label="Full Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
          <Input label="Email Address" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Role" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value as UserRole })} options={[
              { label: 'Admin', value: 'Admin' },
              { label: 'Developer', value: 'Developer' },
              { label: 'Designer', value: 'Designer' },
              { label: 'Manager', value: 'Manager' },
              { label: 'Member', value: 'Member' },
            ]} />
            <Select label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as UserStatus })} options={[
              { label: 'Active', value: 'Active' },
              { label: 'Pending', value: 'Pending' },
              { label: 'Inactive', value: 'Inactive' },
            ]} />
          </div>
          <Input label="Location" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setEditingUser(null)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Modal>

      {/* Delete User Modal */}
      <Modal isOpen={!!deletingUser} onClose={() => setDeletingUser(null)} title="Delete User Account" subtitle="This action cannot be undone.">
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Are you sure you want to delete <span className="font-bold text-rose-400">{deletingUser?.name}</span> ({deletingUser?.email})?
          </p>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button variant="ghost" onClick={() => setDeletingUser(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteUser}>Delete User</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
