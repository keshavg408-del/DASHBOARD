import React, { useEffect, useState } from 'react';
import {
  FolderKanban,
  Plus,
  Search,
  Edit,
  Trash2,
  IndianRupee
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, Select } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { CardSkeleton } from '../components/ui/Skeleton';
import { DataService } from '../services/dataService';
import { ProjectRecord, ProjectStatus, ProjectCategory } from '../types/dashboard';

interface ProjectsPageProps {
  onShowToast: (title: string, type: 'success' | 'info' | 'error') => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onShowToast }) => {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingPrj, setEditingPrj] = useState<ProjectRecord | null>(null);
  const [deletingPrj, setDeletingPrj] = useState<ProjectRecord | null>(null);

  // Form Data
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'In Progress' as ProjectStatus,
    category: 'Web App' as ProjectCategory,
    budget: 50000,
    progress: 50,
    lead_name: 'Keshav Gupta',
    due_date: '2026-10-31',
  });

  const loadProjects = async () => {
    setLoading(true);
    const data = await DataService.getProjects();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    await DataService.addProject({
      title: formData.title,
      description: formData.description,
      status: formData.status,
      category: formData.category,
      budget: Number(formData.budget),
      progress: Number(formData.progress),
      lead_name: formData.lead_name,
      due_date: formData.due_date,
    });

    onShowToast(`Created project "${formData.title}"`, 'success');
    setIsAddOpen(false);
    resetForm();
    loadProjects();
  };

  const handleUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPrj) return;

    await DataService.updateProject(editingPrj.id, {
      title: formData.title,
      description: formData.description,
      status: formData.status,
      category: formData.category,
      budget: Number(formData.budget),
      progress: Number(formData.progress),
      lead_name: formData.lead_name,
      due_date: formData.due_date,
    });

    onShowToast(`Updated project "${formData.title}"`, 'success');
    setEditingPrj(null);
    resetForm();
    loadProjects();
  };

  const handleDeleteProject = async () => {
    if (!deletingPrj) return;
    await DataService.deleteProject(deletingPrj.id);
    onShowToast(`Deleted project "${deletingPrj.title}"`, 'info');
    setDeletingPrj(null);
    loadProjects();
  };

  const openEditModal = (p: ProjectRecord) => {
    setEditingPrj(p);
    setFormData({
      title: p.title,
      description: p.description,
      status: p.status,
      category: p.category,
      budget: p.budget,
      progress: p.progress,
      lead_name: p.lead_name,
      due_date: p.due_date,
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'In Progress',
      category: 'Web App',
      budget: 50000,
      progress: 50,
      lead_name: 'Keshav Gupta',
      due_date: '2026-10-31',
    });
  };

  const getStatusBadgeVariant = (st: ProjectStatus) => {
    switch (st) {
      case 'Completed': return 'success';
      case 'In Progress': return 'purple';
      case 'On Hold': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-brand-500/20 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Projects & Sprint Pipeline
          </h2>
          <p className="text-xs text-slate-400">
            Track product initiatives, sprint progress bars, budgets (₹ INR), and lead assignments.
          </p>
        </div>

        <Button variant="primary" size="sm" onClick={() => { resetForm(); setIsAddOpen(true); }} leftIcon={<Plus className="w-4 h-4" />}>
          Create Project
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-80">
            <Input
              placeholder="Search project title or spec..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[
                { label: 'Category: All', value: 'All' },
                { label: 'Design System', value: 'Design System' },
                { label: 'Cloud', value: 'Cloud' },
                { label: 'Mobile App', value: 'Mobile App' },
                { label: 'AI/ML', value: 'AI/ML' },
                { label: 'Web App', value: 'Web App' },
              ]}
            />

            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { label: 'Status: All', value: 'All' },
                { label: 'In Progress', value: 'In Progress' },
                { label: 'Completed', value: 'Completed' },
                { label: 'On Hold', value: 'On Hold' },
                { label: 'Archived', value: 'Archived' },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : filteredProjects.length === 0 ? (
        <Card>
          <div className="p-12 text-center text-slate-400 space-y-3">
            <FolderKanban className="w-10 h-10 mx-auto opacity-30" />
            <p className="text-sm font-semibold">No projects matching criteria</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((p) => (
            <Card key={p.id} hoverEffect className="flex flex-col justify-between">
              <CardContent className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-400 bg-brand-500/20 px-2 py-0.5 rounded border border-brand-500/30">
                      {p.category}
                    </span>
                    <h3 className="text-base font-extrabold text-white tracking-tight mt-1.5">{p.title}</h3>
                  </div>

                  <Badge variant={getStatusBadgeVariant(p.status)} size="sm" dot>
                    {p.status}
                  </Badge>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                {/* Progress Bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-400">Sprint Progress</span>
                    <span className="font-mono text-brand-400 font-bold">{p.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-600 to-cyan-400 transition-all duration-500"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>

                {/* Meta details */}
                <div className="pt-3 border-t border-brand-500/15 grid grid-cols-3 gap-2 text-[11px] text-slate-400">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-500">Budget</span>
                    <span className="font-mono font-bold text-emerald-400">₹{p.budget.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-500">Lead</span>
                    <span className="font-bold text-white truncate block">{p.lead_name}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-500">Due Date</span>
                    <span className="font-mono text-white">{p.due_date}</span>
                  </div>
                </div>
              </CardContent>

              {/* Action Buttons */}
              <div className="px-5 py-3 bg-black/40 border-t border-brand-500/15 flex items-center justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => openEditModal(p)} leftIcon={<Edit className="w-3.5 h-3.5" />}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setDeletingPrj(p)} className="text-rose-400 hover:text-rose-300" leftIcon={<Trash2 className="w-3.5 h-3.5" />}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add Project Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Project" subtitle="Add initiative to Supabase projects table">
        <form onSubmit={handleAddProject} className="space-y-4">
          <Input label="Project Title" placeholder="NextGen AI Pipeline" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
          <Input label="Description / Specification" placeholder="Detailed roadmap spec..." value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value as ProjectCategory })} options={[
              { label: 'Web App', value: 'Web App' },
              { label: 'Mobile App', value: 'Mobile App' },
              { label: 'Cloud', value: 'Cloud' },
              { label: 'Design System', value: 'Design System' },
              { label: 'AI/ML', value: 'AI/ML' },
            ]} />
            <Select label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as ProjectStatus })} options={[
              { label: 'In Progress', value: 'In Progress' },
              { label: 'Completed', value: 'Completed' },
              { label: 'On Hold', value: 'On Hold' },
              { label: 'Archived', value: 'Archived' },
            ]} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input label="Budget (₹ INR)" type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: Number(e.target.value) })} leftIcon={<IndianRupee className="w-4 h-4 text-emerald-400" />} />
            <Input label="Progress (%)" type="number" min={0} max={100} value={formData.progress} onChange={e => setFormData({ ...formData, progress: Number(e.target.value) })} />
            <Input label="Lead Name" value={formData.lead_name} onChange={e => setFormData({ ...formData, lead_name: e.target.value })} />
          </div>
          <Input label="Due Date" type="date" value={formData.due_date} onChange={e => setFormData({ ...formData, due_date: e.target.value })} />
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Project</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Project Modal */}
      <Modal isOpen={!!editingPrj} onClose={() => setEditingPrj(null)} title="Edit Project Details" subtitle={`Updating record ${editingPrj?.id}`}>
        <form onSubmit={handleUpdateProject} className="space-y-4">
          <Input label="Project Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
          <Input label="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value as ProjectCategory })} options={[
              { label: 'Web App', value: 'Web App' },
              { label: 'Mobile App', value: 'Mobile App' },
              { label: 'Cloud', value: 'Cloud' },
              { label: 'Design System', value: 'Design System' },
              { label: 'AI/ML', value: 'AI/ML' },
            ]} />
            <Select label="Status" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as ProjectStatus })} options={[
              { label: 'In Progress', value: 'In Progress' },
              { label: 'Completed', value: 'Completed' },
              { label: 'On Hold', value: 'On Hold' },
              { label: 'Archived', value: 'Archived' },
            ]} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Input label="Budget (₹ INR)" type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: Number(e.target.value) })} leftIcon={<IndianRupee className="w-4 h-4 text-emerald-400" />} />
            <Input label="Progress (%)" type="number" min={0} max={100} value={formData.progress} onChange={e => setFormData({ ...formData, progress: Number(e.target.value) })} />
            <Input label="Lead Name" value={formData.lead_name} onChange={e => setFormData({ ...formData, lead_name: e.target.value })} />
          </div>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button type="button" variant="ghost" onClick={() => setEditingPrj(null)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Project Modal */}
      <Modal isOpen={!!deletingPrj} onClose={() => setDeletingPrj(null)} title="Delete Project Record" subtitle="Confirm deletion">
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            Are you sure you want to delete <span className="font-bold text-rose-400">{deletingPrj?.title}</span>?
          </p>
          <div className="pt-3 flex justify-end gap-2 border-t border-brand-500/15">
            <Button variant="ghost" onClick={() => setDeletingPrj(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleDeleteProject}>Delete Project</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
