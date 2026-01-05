'use client';

import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderGit2,
  Settings,
  Plus,
  Sparkles,
  Activity
} from 'lucide-react';

interface SidebarProps {
  onAddRepo: () => void;
  repoCount: number;
}

export default function Sidebar({ onAddRepo, repoCount }: SidebarProps) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed left-0 top-0 h-screen w-64 bg-[var(--bg-deep)] border-r border-[var(--border-subtle)] flex flex-col z-50"
    >
      {/* Logo */}
      <div className="p-6 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-violet)] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-[var(--bg-void)]" />
          </div>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)] text-lg tracking-tight">
              Claude Repos
            </h1>
            <p className="text-xs text-[var(--text-muted)] mono">
              Project Tracker
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <div className="sidebar-item active flex items-center gap-3 px-4 py-3 rounded-lg bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer">
          <LayoutDashboard className="w-5 h-5 text-[var(--accent-cyan)]" />
          <span className="font-medium">Dashboard</span>
        </div>

        <div className="sidebar-item flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer">
          <FolderGit2 className="w-5 h-5" />
          <span className="font-medium">All Repos</span>
          <span className="ml-auto bg-[var(--bg-elevated)] text-[var(--text-muted)] text-xs px-2 py-0.5 rounded mono">
            {repoCount}
          </span>
        </div>

        <div className="sidebar-item flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer">
          <Activity className="w-5 h-5" />
          <span className="font-medium">Activity</span>
        </div>

        <div className="sidebar-item flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] cursor-pointer">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </div>
      </nav>

      {/* Add Repo Button */}
      <div className="p-4 border-t border-[var(--border-subtle)]">
        <button
          onClick={onAddRepo}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Repository
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-amber)] to-[var(--accent-rose)] flex items-center justify-center text-[var(--bg-void)] font-semibold text-sm">
            N
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)] truncate">
              Noah Schlorf
            </p>
            <p className="text-xs text-[var(--text-muted)]">Developer</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
