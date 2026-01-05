'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Terminal,
  Edit3,
  Trash2,
  Calendar,
  FolderOpen,
  Check,
  Plus,
  X,
  Copy,
  CheckCircle2,
  Circle,
  Zap,
  ListTodo,
} from 'lucide-react';
import { Repo, Tag, ChecklistItem, TAG_COLORS } from '@/types/repo';

interface RepoCardProps {
  repo: Repo;
  onUpdate: (repo: Repo) => void;
  onDelete: (id: string) => void;
}

export default function RepoCard({ repo, onUpdate, onDelete }: RepoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedNotes, setEditedNotes] = useState(repo.notes);
  const [newTag, setNewTag] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [newChecklistCategory, setNewChecklistCategory] = useState<'status' | 'feature' | 'activity'>('status');
  const [copied, setCopied] = useState(false);

  const completedTasks = repo.checklist.filter((item) => item.completed).length;
  const totalTasks = repo.checklist.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const handleToggleChecklist = (itemId: string) => {
    const updatedChecklist = repo.checklist.map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdate({ ...repo, checklist: updatedChecklist });
  };

  const handleAddChecklistItem = () => {
    if (!newChecklistItem.trim()) return;
    const newItem: ChecklistItem = {
      id: `c${Date.now()}`,
      text: newChecklistItem.trim(),
      completed: false,
      category: newChecklistCategory,
    };
    onUpdate({ ...repo, checklist: [...repo.checklist, newItem] });
    setNewChecklistItem('');
  };

  const handleDeleteChecklistItem = (itemId: string) => {
    onUpdate({
      ...repo,
      checklist: repo.checklist.filter((item) => item.id !== itemId),
    });
  };

  const handleAddTag = () => {
    if (!newTag.trim()) return;
    const randomColor = TAG_COLORS[Math.floor(Math.random() * TAG_COLORS.length)];
    const tag: Tag = {
      id: `t${Date.now()}`,
      name: newTag.trim().toLowerCase(),
      color: randomColor.name,
    };
    onUpdate({ ...repo, tags: [...repo.tags, tag] });
    setNewTag('');
    setShowTagInput(false);
  };

  const handleRemoveTag = (tagId: string) => {
    onUpdate({ ...repo, tags: repo.tags.filter((t) => t.id !== tagId) });
  };

  const handleSaveNotes = () => {
    onUpdate({ ...repo, notes: editedNotes });
    setIsEditing(false);
  };

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText(`cd "${repo.path}"`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for browsers without clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = `cd "${repo.path}"`;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (e) {
        console.error('Failed to copy:', e);
      }
      document.body.removeChild(textArea);
    }
  };

  const getTagClasses = (colorName: string) => {
    const color = TAG_COLORS.find((c) => c.name === colorName) || TAG_COLORS[0];
    return `${color.bg} ${color.border} ${color.text}`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'status':
        return <Circle className="w-3 h-3" />;
      case 'feature':
        return <Zap className="w-3 h-3" />;
      case 'activity':
        return <ListTodo className="w-3 h-3" />;
      default:
        return <Circle className="w-3 h-3" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'status':
        return 'text-[var(--accent-cyan)]';
      case 'feature':
        return 'text-[var(--accent-amber)]';
      case 'activity':
        return 'text-[var(--accent-emerald)]';
      default:
        return 'text-[var(--text-muted)]';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-card glow-hover rounded-xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center">
                <FolderOpen className="w-5 h-5 text-[var(--accent-cyan)]" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] truncate">
                  {repo.name}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mono truncate max-w-[300px]">
                  {repo.path}
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {repo.tags.map((tag) => (
                <span
                  key={tag.id}
                  className={`tag ${getTagClasses(tag.color)} flex items-center gap-1 group`}
                >
                  {tag.name}
                  <button
                    onClick={() => handleRemoveTag(tag.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {showTagInput ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                    placeholder="tag name"
                    className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded px-2 py-1 text-xs mono w-24 focus:outline-none focus:border-[var(--accent-cyan)]"
                    autoFocus
                  />
                  <button
                    onClick={handleAddTag}
                    className="p-1 text-[var(--accent-cyan)] hover:bg-[var(--bg-surface)] rounded"
                  >
                    <Check className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setShowTagInput(false)}
                    className="p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] rounded"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowTagInput(true)}
                  className="tag bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                >
                  <Plus className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPath}
              className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)] transition-all"
              title="Copy terminal command"
            >
              {copied ? (
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-emerald)]" />
              ) : (
                <Terminal className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`p-2 rounded-lg bg-[var(--bg-surface)] border transition-all ${
                isEditing
                  ? 'border-[var(--accent-amber)] text-[var(--accent-amber)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]'
              }`}
              title="Edit notes"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(repo.id)}
              className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] transition-all"
              title="Delete repo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Meta info */}
        <div className="flex items-center gap-4 mt-4 text-xs text-[var(--text-muted)]">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(repo.lastModified).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completedTasks}/{totalTasks} tasks
          </span>
          {/* Progress bar */}
          <div className="flex-1 h-1.5 bg-[var(--bg-surface)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-emerald)] rounded-full"
            />
          </div>
        </div>

        {/* Description */}
        {repo.description && (
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {repo.description}
          </p>
        )}
      </div>

      {/* Expand toggle */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-5 py-3 flex items-center justify-between bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
      >
        <span className="text-sm font-medium">
          {isExpanded ? 'Hide Details' : 'Show Checklist & Notes'}
        </span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="p-5 border-t border-[var(--border-subtle)] space-y-5">
              {/* Checklist */}
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                  <ListTodo className="w-4 h-4 text-[var(--accent-cyan)]" />
                  Checklist
                </h4>

                {/* Category filters */}
                <div className="flex gap-4 mb-3 text-xs">
                  <span className="flex items-center gap-1 text-[var(--accent-cyan)]">
                    <Circle className="w-3 h-3" /> Status
                  </span>
                  <span className="flex items-center gap-1 text-[var(--accent-amber)]">
                    <Zap className="w-3 h-3" /> Features
                  </span>
                  <span className="flex items-center gap-1 text-[var(--accent-emerald)]">
                    <ListTodo className="w-3 h-3" /> Activity
                  </span>
                </div>

                <div className="space-y-2">
                  {repo.checklist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 group p-2 rounded-lg hover:bg-[var(--bg-surface)] transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => handleToggleChecklist(item.id)}
                        className="custom-checkbox flex-shrink-0"
                      />
                      <span className={getCategoryColor(item.category)}>
                        {getCategoryIcon(item.category)}
                      </span>
                      <span
                        className={`flex-1 text-sm ${
                          item.completed
                            ? 'text-[var(--text-muted)] line-through'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {item.text}
                      </span>
                      <button
                        onClick={() => handleDeleteChecklistItem(item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[var(--text-muted)] hover:text-[var(--accent-rose)] transition-all"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add new checklist item */}
                <div className="mt-3 flex items-center gap-2">
                  <select
                    value={newChecklistCategory}
                    onChange={(e) =>
                      setNewChecklistCategory(
                        e.target.value as 'status' | 'feature' | 'activity'
                      )
                    }
                    className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg px-2 py-2 text-xs mono text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-cyan)]"
                  >
                    <option value="status">Status</option>
                    <option value="feature">Feature</option>
                    <option value="activity">Activity</option>
                  </select>
                  <input
                    type="text"
                    value={newChecklistItem}
                    onChange={(e) => setNewChecklistItem(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddChecklistItem()}
                    placeholder="Add checklist item..."
                    className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[var(--accent-cyan)]"
                  />
                  <button
                    onClick={handleAddChecklistItem}
                    className="p-2 bg-[var(--accent-cyan)] text-[var(--bg-void)] rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                  <Edit3 className="w-4 h-4 text-[var(--accent-amber)]" />
                  Notes
                </h4>
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editedNotes}
                      onChange={(e) => setEditedNotes(e.target.value)}
                      className="textarea-field"
                      rows={4}
                    />
                    <div className="flex gap-2">
                      <button onClick={handleSaveNotes} className="btn-primary text-sm">
                        Save Notes
                      </button>
                      <button
                        onClick={() => {
                          setEditedNotes(repo.notes);
                          setIsEditing(false);
                        }}
                        className="btn-secondary text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[var(--text-secondary)] bg-[var(--bg-surface)] rounded-lg p-4 whitespace-pre-wrap">
                    {repo.notes || 'No notes yet. Click edit to add some.'}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
