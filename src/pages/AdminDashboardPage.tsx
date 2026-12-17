import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  JournalContent,
  ContentType,
  ContentStatus,
} from '../types/journal';
import {
  getAllAdminContent,
  updateContentStatus,
  deleteJournalItem,
  seedInitialJournalContent,
} from '../services/journalService';
import { checkCloudflareStreamConfig } from '../services/videoService';
import {
  PlusCircle,
  Search,
  Filter,
  Play,
  Film,
  FileText,
  Clock,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  LogOut,
  RefreshCw,
  AlertTriangle,
  Info,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

interface AdminDashboardPageProps {
  onCreateNew: () => void;
  onEditContent: (id: string, type: ContentType) => void;
  onPreviewPublic: (item: JournalContent) => void;
  onSignOut: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onCreateNew,
  onEditContent,
  onPreviewPublic,
  onSignOut,
}) => {
  const { user, signOutUser } = useAuth();
  const [items, setItems] = useState<JournalContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters
  const [typeFilter, setTypeFilter] = useState<'all' | ContentType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ContentStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<JournalContent | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Notification / Success state
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Cloudflare Stream Info toggle
  const [showStreamInfo, setShowStreamInfo] = useState(false);
  const streamConfig = checkCloudflareStreamConfig();

  const loadContent = async () => {
    setLoading(true);
    try {
      const data = await getAllAdminContent();
      setItems(data || []);
    } catch (err: any) {
      console.error('Error fetching admin content:', err);
      setMessage({ text: 'Failed to retrieve administrative records.', type: 'error' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadContent();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadContent();
  };

  // Seed sample records
  const handleSeed = async () => {
    if (!user) return;
    setRefreshing(true);
    try {
      await seedInitialJournalContent(user.uid, user.email || 'iloritolulope02@gmail.com');
      setMessage({ text: 'Database seeded with curated editorial content.', type: 'success' });
      await loadContent();
    } catch (err: any) {
      setMessage({ text: 'Seeding failed: ' + (err.message || 'Permissions error'), type: 'error' });
      setRefreshing(false);
    }
  };

  // Toggle publish / unpublish
  const handleToggleStatus = async (item: JournalContent) => {
    const nextStatus: ContentStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      await updateContentStatus(item.type, item.id, nextStatus);
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: nextStatus } : i))
      );
      setMessage({
        text: `Item "${item.title}" updated to status: ${nextStatus.toUpperCase()}`,
        type: 'success',
      });
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ text: 'Could not update status: ' + err.message, type: 'error' });
    }
  };

  // Delete item execution
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteJournalItem(deleteTarget.type, deleteTarget.id);
      setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      setMessage({ text: `Deleted "${deleteTarget.title}".`, type: 'success' });
      setDeleteTarget(null);
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage({ text: 'Delete failed: ' + err.message, type: 'error' });
    } finally {
      setIsDeleting(false);
    }
  };

  // Computed metrics
  const stats = useMemo(() => {
    return {
      total: items.length,
      videos: items.filter((i) => i.type === 'video').length,
      films: items.filter((i) => i.type === 'film_series').length,
      episodes: items.filter((i) => i.type === 'episode').length,
      notes: items.filter((i) => i.type === 'field_note').length,
      published: items.filter((i) => i.status === 'published').length,
      drafts: items.filter((i) => i.status === 'draft').length,
      scheduled: items.filter((i) => i.status === 'scheduled').length,
    };
  }, [items]);

  // Filtered Items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesQuery =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesType && matchesStatus && matchesQuery;
    });
  }, [items, typeFilter, statusFilter, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 md:py-14 space-y-10">
      {/* Top Bar: Title & User Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C2D77A]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#263B30] dark:text-[#C2D77A] font-semibold">
              Ilori Toluwa Publishing Studio
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#263B30] dark:text-[#F5F3EA] mt-1">
            Publishing Dashboard
          </h1>
          <p className="text-xs text-[#252923]/70 dark:text-[#F5F3EA]/70 mt-0.5">
            Signed in as <span className="font-mono text-[#263B30] dark:text-[#C2D77A]">{user?.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onCreateNew}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] hover:bg-[#192720] dark:hover:bg-[#d4e695] transition-colors rounded-sm flex items-center gap-2 shadow-xs"
          >
            <PlusCircle className="w-4 h-4 text-[#C2D77A] dark:text-[#17211B]" />
            <span>Create New Content</span>
          </button>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2.5 text-xs text-[#252923] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#1E2B22] hover:bg-[#E6E1D1] dark:hover:bg-[#263B30] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm transition-colors"
            title="Refresh database records"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => {
              signOutUser();
              onSignOut();
            }}
            className="p-2.5 text-xs text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 border border-rose-300 dark:border-rose-800 rounded-sm transition-colors"
            title="Sign out of admin session"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Message Banner */}
      {message && (
        <div
          className={`p-4 rounded-sm text-xs flex items-center justify-between border ${
            message.type === 'success'
              ? 'bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 border-emerald-600/30'
              : 'bg-rose-950/20 text-rose-800 dark:text-rose-300 border-rose-600/30'
          }`}
        >
          <span>{message.text}</span>
          <button
            onClick={() => setMessage(null)}
            className="text-[11px] font-mono uppercase underline hover:opacity-80"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Total Items', value: stats.total, color: 'text-[#263B30] dark:text-[#F5F3EA]' },
          { label: 'Published', value: stats.published, color: 'text-emerald-700 dark:text-emerald-400' },
          { label: 'Drafts', value: stats.drafts, color: 'text-[#C77B5B]' },
          { label: 'Scheduled', value: stats.scheduled, color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Videos', value: stats.videos, color: 'text-[#263B30] dark:text-[#C2D77A]' },
          { label: 'Film Series', value: stats.films, color: 'text-[#263B30] dark:text-[#C2D77A]' },
          { label: 'Episodes', value: stats.episodes, color: 'text-[#263B30] dark:text-[#C2D77A]' },
          { label: 'Field Notes', value: stats.notes, color: 'text-[#263B30] dark:text-[#C2D77A]' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="p-3 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm text-center"
          >
            <div className={`text-xl font-bold font-mono ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#252923]/60 dark:text-[#F5F3EA]/60 mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Cloudflare Stream Integration Status Callout */}
      <div className="p-4 bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C77B5B]" />
            <span className="font-semibold text-[#263B30] dark:text-[#F5F3EA]">
              Video Hosting Integration: Workflow A (Social Videos Active) · Workflow B (Cloudflare Stream Ready)
            </span>
          </div>
          <button
            onClick={() => setShowStreamInfo(!showStreamInfo)}
            className="text-[11px] text-[#C77B5B] hover:underline font-mono"
          >
            {showStreamInfo ? 'Hide Details' : 'Configure Cloudflare Stream →'}
          </button>
        </div>

        {showStreamInfo && (
          <div className="pt-2 text-xs text-[#252923]/75 dark:text-[#F5F3EA]/75 space-y-2 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10">
            <p className="leading-relaxed">
              <strong>Workflow A (YouTube & Vimeo)</strong> works instantly without additional API keys. Simply paste any valid video URL into the publishing editor.
            </p>
            <p className="leading-relaxed">
              <strong>Workflow B (Original Short Film Uploads)</strong> uses Cloudflare Stream for direct video file hosting. To activate, set <code className="bg-[#ECE9DD] dark:bg-[#17211B] px-1 py-0.5 rounded-xs font-mono">CLOUDFLARE_ACCOUNT_ID</code> and <code className="bg-[#ECE9DD] dark:bg-[#17211B] px-1 py-0.5 rounded-xs font-mono">CLOUDFLARE_API_TOKEN</code> in your environment secrets.
            </p>
          </div>
        )}
      </div>

      {/* Filters & Search Toolbar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#C77B5B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search content by title, slug, or tag..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm focus:outline-none focus:border-[#263B30] dark:focus:border-[#C2D77A] text-[#252923] dark:text-[#F5F3EA]"
            />
          </div>

          {/* Type Filter */}
          <div className="md:col-span-4 flex items-center gap-1.5 overflow-x-auto text-xs">
            {[
              { id: 'all', label: 'All' },
              { id: 'video', label: 'Videos' },
              { id: 'film_series', label: 'Series' },
              { id: 'episode', label: 'Episodes' },
              { id: 'field_note', label: 'Notes' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTypeFilter(t.id as any)}
                className={`px-2.5 py-1.5 rounded-sm transition-colors shrink-0 text-xs ${
                  typeFilter === t.id
                    ? 'bg-[#263B30] text-[#C2D77A] font-semibold'
                    : 'bg-[#ECE9DD] dark:bg-[#1E2B22] text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="md:col-span-3 flex items-center justify-end gap-1.5 text-xs">
            <span className="text-[#252923]/60 dark:text-[#F5F3EA]/60 text-[11px] font-mono">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/15 dark:border-[#F5F3EA]/15 rounded-sm p-1.5 text-xs text-[#252923] dark:text-[#F5F3EA] focus:outline-none"
            >
              <option value="all">All States</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Records Table */}
      <div className="bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/10 dark:border-[#F5F3EA]/10 rounded-sm overflow-hidden">
        {loading ? (
          <div className="py-20 text-center font-mono text-xs text-[#252923]/60 dark:text-[#F5F3EA]/60">
            Fetching publishing records from Firestore...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center space-y-4 px-6">
            <p className="font-serif font-bold text-base text-[#263B30] dark:text-[#F5F3EA]">
              No publishing records found matching your filters.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onCreateNew}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F3EA] dark:text-[#17211B] bg-[#263B30] dark:bg-[#C2D77A] rounded-sm"
              >
                Create First Item
              </button>
              {items.length === 0 && (
                <button
                  onClick={handleSeed}
                  className="px-4 py-2 text-xs text-[#263B30] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#17211B] border border-[#252923]/20 dark:border-[#F5F3EA]/20 rounded-sm hover:underline"
                >
                  Seed Curated Initial Library
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#ECE9DD] dark:bg-[#17211B] border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 text-[11px] font-mono uppercase tracking-wider text-[#252923]/70 dark:text-[#F5F3EA]/70">
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Title & Slug</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#252923]/10 dark:divide-[#F5F3EA]/10">
                {filteredItems.map((item) => {
                  const isPublished = item.status === 'published';
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F5F3EA] dark:hover:bg-[#1A261E] transition-colors"
                    >
                      {/* Type Badge */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-xs text-[10px] font-mono font-bold uppercase tracking-wider ${
                            item.type === 'video'
                              ? 'bg-[#263B30] text-[#C2D77A]'
                              : item.type === 'film_series'
                              ? 'bg-[#C77B5B] text-[#F5F3EA]'
                              : item.type === 'episode'
                              ? 'bg-[#3A4E42] text-[#F5F3EA]'
                              : 'bg-[#ECE9DD] text-[#252923] dark:bg-[#17211B] dark:text-[#C2D77A]'
                          }`}
                        >
                          {item.type === 'video' && <Play className="w-2.5 h-2.5 fill-current" />}
                          {item.type === 'film_series' && <Film className="w-2.5 h-2.5" />}
                          {item.type === 'episode' && <Film className="w-2.5 h-2.5" />}
                          {item.type === 'field_note' && <FileText className="w-2.5 h-2.5" />}
                          <span>{item.type.replace('_', ' ')}</span>
                        </span>
                      </td>

                      {/* Title & Slug */}
                      <td className="py-3.5 px-4">
                        <div className="font-serif font-bold text-sm text-[#263B30] dark:text-[#F5F3EA] max-w-md line-clamp-1">
                          {item.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#252923]/60 dark:text-[#F5F3EA]/60">
                          /{item.slug}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-xs text-[10px] font-mono font-semibold uppercase ${
                            isPublished
                              ? 'bg-emerald-950/20 text-emerald-800 dark:text-emerald-300 border border-emerald-600/30'
                              : item.status === 'draft'
                              ? 'bg-amber-950/20 text-amber-800 dark:text-amber-300 border border-amber-600/30'
                              : item.status === 'scheduled'
                              ? 'bg-blue-950/20 text-blue-800 dark:text-blue-300 border border-blue-600/30'
                              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isPublished
                                ? 'bg-emerald-500'
                                : item.status === 'draft'
                                ? 'bg-amber-500'
                                : item.status === 'scheduled'
                                ? 'bg-blue-500'
                                : 'bg-gray-500'
                            }`}
                          />
                          <span>{item.status}</span>
                        </span>
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-4 whitespace-nowrap text-[11px] font-mono text-[#252923]/60 dark:text-[#F5F3EA]/60">
                        {item.publicationDate || item.createdAt.slice(0, 10)}
                      </td>

                      {/* Action Buttons */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                        {/* Preview */}
                        <button
                          onClick={() => onPreviewPublic(item)}
                          className="p-1.5 text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30] dark:hover:text-[#C2D77A] transition-colors rounded-sm"
                          title="Preview public presentation"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => onEditContent(item.id, item.type)}
                          className="p-1.5 text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30] dark:hover:text-[#C2D77A] transition-colors rounded-sm"
                          title="Edit content"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        {/* Toggle Publish / Unpublish */}
                        <button
                          onClick={() => handleToggleStatus(item)}
                          className={`p-1.5 transition-colors rounded-sm ${
                            isPublished
                              ? 'text-amber-700 hover:text-amber-900'
                              : 'text-emerald-700 hover:text-emerald-900'
                          }`}
                          title={isPublished ? 'Unpublish (set to Draft)' : 'Publish immediately'}
                        >
                          {isPublished ? (
                            <XCircle className="w-4 h-4" />
                          ) : (
                            <CheckCircle className="w-4 h-4" />
                          )}
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="p-1.5 text-rose-600 hover:text-rose-800 transition-colors rounded-sm"
                          title="Delete content"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-[#263B30]/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF8F2] dark:bg-[#1E2B22] border border-[#252923]/20 dark:border-[#F5F3EA]/20 max-w-md w-full p-6 rounded-sm shadow-xl space-y-4 animate-fadeIn">
            <div className="flex items-center gap-2 text-rose-600">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h3 className="font-serif font-bold text-lg text-[#263B30] dark:text-[#F5F3EA]">
                Confirm Destructive Action
              </h3>
            </div>
            <p className="text-xs text-[#252923]/80 dark:text-[#F5F3EA]/80 leading-relaxed">
              Are you sure you want to permanently delete{' '}
              <strong>"{deleteTarget.title}"</strong> ({deleteTarget.type.replace('_', ' ')})?
              This operation will permanently remove the record from Cloud Firestore.
            </p>
            <div className="pt-2 flex items-center justify-end gap-3 text-xs">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="px-4 py-2 text-[#252923]/70 dark:text-[#F5F3EA]/70 hover:text-[#263B30] dark:hover:text-[#F5F3EA]"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="px-4 py-2 bg-rose-600 text-white font-semibold uppercase tracking-wider rounded-sm hover:bg-rose-700 transition-colors"
              >
                {isDeleting ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
