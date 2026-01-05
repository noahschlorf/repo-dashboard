'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  LayoutGrid,
  List,
  RefreshCw,
  FolderGit2,
  CheckCircle2,
  Clock,
  TrendingUp
} from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import RepoCard from '@/components/RepoCard';
import AddRepoModal from '@/components/AddRepoModal';
import { Repo } from '@/types/repo';
import { clientStorage } from '@/lib/storage';
import initialData from '@/data/repos.json';

export default function Dashboard() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Initialize repos from localStorage or default data
  useEffect(() => {
    const loadedRepos = clientStorage.initFromData(initialData.repos as Repo[]);
    setRepos(loadedRepos);
    setIsLoading(false);
  }, []);

  // Save to localStorage whenever repos change (but not on initial load)
  useEffect(() => {
    if (!isLoading) {
      clientStorage.saveRepos(repos);
    }
  }, [repos, isLoading]);

  const handleAddRepo = useCallback((newRepo: Repo) => {
    setRepos((prev) => [...prev, newRepo]);
  }, []);

  const handleUpdateRepo = useCallback((updatedRepo: Repo) => {
    setRepos((prev) =>
      prev.map((repo) => (repo.id === updatedRepo.id ? updatedRepo : repo))
    );
  }, []);

  const handleDeleteRepo = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this repository?')) {
      setRepos((prev) => prev.filter((repo) => repo.id !== id));
    }
  }, []);

  // Filter repos based on search and tag
  const filteredRepos = repos.filter((repo) => {
    const matchesSearch =
      searchQuery === '' ||
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.notes.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTag =
      filterTag === null || repo.tags.some((tag) => tag.name === filterTag);

    return matchesSearch && matchesTag;
  });

  // Get all unique tags across repos
  const allTags = Array.from(
    new Set(repos.flatMap((repo) => repo.tags.map((tag) => tag.name)))
  );

  // Stats calculations
  const totalTasks = repos.reduce((sum, repo) => sum + repo.checklist.length, 0);
  const completedTasks = repos.reduce(
    (sum, repo) => sum + repo.checklist.filter((item) => item.completed).length,
    0
  );
  const activeRepos = repos.filter((repo) =>
    repo.tags.some((tag) => tag.name === 'active')
  ).length;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <RefreshCw className="w-8 h-8 text-[var(--accent-cyan)]" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh">
      <Sidebar onAddRepo={() => setIsAddModalOpen(true)} repoCount={repos.length} />

      {/* Main content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
            Project Dashboard
          </h1>
          <p className="text-[var(--text-secondary)]">
            Track your Claude coding sessions and project progress
          </p>
        </motion.div>

        {/* Stats cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-cyan)]/10 flex items-center justify-center">
                <FolderGit2 className="w-5 h-5 text-[var(--accent-cyan)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {repos.length}
                </p>
                <p className="text-xs text-[var(--text-muted)]">Total Repos</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-emerald)]/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[var(--accent-emerald)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {activeRepos}
                </p>
                <p className="text-xs text-[var(--text-muted)]">Active Projects</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-amber)]/10 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent-amber)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {completedTasks}/{totalTasks}
                </p>
                <p className="text-xs text-[var(--text-muted)]">Tasks Done</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-violet)]/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[var(--accent-violet)]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text-primary)]">
                  {totalTasks > 0
                    ? Math.round((completedTasks / totalTasks) * 100)
                    : 0}%
                </p>
                <p className="text-xs text-[var(--text-muted)]">Completion</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search and filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1 min-w-[280px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repos..."
              className="input-field pl-11"
            />
          </div>

          {/* Tag filter */}
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <select
              value={filterTag || ''}
              onChange={(e) => setFilterTag(e.target.value || null)}
              className="input-field pl-11 pr-10 appearance-none cursor-pointer min-w-[160px]"
            >
              <option value="">All Tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-1 bg-[var(--bg-surface)] rounded-lg p-1 border border-[var(--border-subtle)]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[var(--bg-elevated)] text-[var(--accent-cyan)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-[var(--bg-elevated)] text-[var(--accent-cyan)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Repos grid/list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
              : 'flex flex-col gap-4'
          }
        >
          {filteredRepos.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <FolderGit2 className="w-16 h-16 mx-auto text-[var(--text-muted)] mb-4" />
              <h3 className="text-lg font-semibold text-[var(--text-secondary)] mb-2">
                {searchQuery || filterTag ? 'No repos found' : 'No repos yet'}
              </h3>
              <p className="text-[var(--text-muted)] mb-4">
                {searchQuery || filterTag
                  ? 'Try adjusting your search or filters'
                  : 'Add your first repository to get started'}
              </p>
              {!searchQuery && !filterTag && (
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="btn-primary"
                >
                  Add Repository
                </button>
              )}
            </div>
          ) : (
            filteredRepos.map((repo) => (
              <RepoCard
                key={repo.id}
                repo={repo}
                onUpdate={handleUpdateRepo}
                onDelete={handleDeleteRepo}
              />
            ))
          )}
        </motion.div>
      </main>

      {/* Add repo modal */}
      <AddRepoModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddRepo}
      />
    </div>
  );
}
