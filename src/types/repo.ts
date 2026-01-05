export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  category: 'status' | 'feature' | 'activity';
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Repo {
  id: string;
  name: string;
  path: string;
  lastModified: string;
  description?: string;
  notes: string;
  tags: Tag[];
  checklist: ChecklistItem[];
  createdAt: string;
  isExpanded?: boolean;
}

export const TAG_COLORS = [
  { name: 'cyan', bg: 'bg-cyan-500/20', border: 'border-cyan-500/50', text: 'text-cyan-400' },
  { name: 'amber', bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400' },
  { name: 'emerald', bg: 'bg-emerald-500/20', border: 'border-emerald-500/50', text: 'text-emerald-400' },
  { name: 'rose', bg: 'bg-rose-500/20', border: 'border-rose-500/50', text: 'text-rose-400' },
  { name: 'violet', bg: 'bg-violet-500/20', border: 'border-violet-500/50', text: 'text-violet-400' },
  { name: 'blue', bg: 'bg-blue-500/20', border: 'border-blue-500/50', text: 'text-blue-400' },
  { name: 'orange', bg: 'bg-orange-500/20', border: 'border-orange-500/50', text: 'text-orange-400' },
  { name: 'pink', bg: 'bg-pink-500/20', border: 'border-pink-500/50', text: 'text-pink-400' },
];
