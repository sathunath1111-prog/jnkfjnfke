import React, { useState } from 'react';
import {
  KeyRound,
  ShieldCheck,
  Search,
  Plus,
  Copy,
  Check,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  Download,
  Filter,
  X,
  Lock,
  Sparkles,
  Database,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { CredentialVaultItem } from '../types';

interface CredentialsVaultStudioProps {
  credentials: CredentialVaultItem[];
  onAddCredential: (item: Partial<CredentialVaultItem>) => void;
  onUpdateCredential: (item: CredentialVaultItem) => void;
  onDeleteCredential: (id: string) => void;
}

export function CredentialsVaultStudio({
  credentials,
  onAddCredential,
  onUpdateCredential,
  onDeleteCredential,
}: CredentialsVaultStudioProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CredentialVaultItem | null>(null);

  const [formState, setFormState] = useState({
    accountName: '',
    username: '',
    passwordHint: '',
    recoveryAccount: '',
    category: 'Personal' as 'Personal' | 'Social' | 'Business' | 'Store' | 'Database',
    notes: '',
  });

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormState({
      accountName: '',
      username: '',
      passwordHint: '',
      recoveryAccount: '',
      category: 'Personal',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: CredentialVaultItem) => {
    setEditingItem(item);
    setFormState({
      accountName: item.accountName,
      username: item.username,
      passwordHint: item.passwordHint,
      recoveryAccount: item.recoveryAccount,
      category: item.category || 'Personal',
      notes: item.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.accountName) return;

    if (editingItem) {
      onUpdateCredential({
        ...editingItem,
        accountName: formState.accountName,
        username: formState.username || formState.accountName,
        passwordHint: formState.passwordHint,
        recoveryAccount: formState.recoveryAccount,
        category: formState.category,
        notes: formState.notes,
        lastUpdated: 'Just now',
      });
    } else {
      onAddCredential({
        accountName: formState.accountName,
        username: formState.username || formState.accountName,
        passwordHint: formState.passwordHint,
        recoveryAccount: formState.recoveryAccount,
        category: formState.category,
        notes: formState.notes,
        lastUpdated: 'Just now',
      });
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete credentials for "${name}"?`)) {
      onDeleteCredential(id);
    }
  };

  const exportAsText = () => {
    const lines = credentials.map(
      (c) => `${c.accountName}\tPass hint: ${c.passwordHint}\trecovry ac: ${c.recoveryAccount}`
    );
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'account_credentials_vault.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredCredentials = credentials.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.accountName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.passwordHint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.recoveryAccount.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-indigo-900/60 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>IDSOFT SYSTEM MODULE • ENCRYPTED VAULT</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight flex items-center space-x-2">
              <KeyRound className="w-6 h-6 text-amber-400" />
              <span>Account Credentials & Hints Database</span>
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl mt-1">
              Manage your accounts, password hints, and recovery accounts. All entries are stored securely in your IDSOFT database and fully editable.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={exportAsText}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold px-3.5 py-2.5 rounded-xl transition cursor-pointer flex items-center space-x-1.5"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Export List</span>
            </button>

            <button
              onClick={handleOpenAddModal}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition shadow-md cursor-pointer flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Credential</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800/80 text-xs">
          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Accounts</span>
            <span className="text-lg font-black text-amber-400">{credentials.length} Records</span>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Recovery Ac 888</span>
            <span className="text-lg font-black text-emerald-400">
              {credentials.filter((c) => c.recoveryAccount === '888').length} Accounts
            </span>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Recovery Ac 666 / 777</span>
            <span className="text-lg font-black text-cyan-400">
              {credentials.filter((c) => c.recoveryAccount !== '888').length} Accounts
            </span>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/50">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Vault Security</span>
            <span className="text-lg font-black text-indigo-400">Active & Syncing</span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search accounts, password hints, recovery AC..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto">
          {['all', 'Personal', 'Social', 'Store', 'Business', 'Database'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Credentials Table / Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Account Name</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Password Hint</th>
                <th className="py-3.5 px-4">Recovery AC</th>
                <th className="py-3.5 px-4">Notes</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredCredentials.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                    No matching account credentials found.
                  </td>
                </tr>
              ) : (
                filteredCredentials.map((item) => {
                  const isRevealed = !!revealedIds[item.id];
                  const hintKey = `hint-${item.id}`;
                  const recKey = `rec-${item.id}`;

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      {/* Account Name */}
                      <td className="py-3.5 px-4 font-extrabold text-slate-900">
                        <div className="flex items-center space-x-2">
                          <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-black shrink-0">
                            {item.accountName.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="block text-slate-900">{item.accountName}</span>
                            <span className="text-[10px] text-slate-400 font-normal">{item.username}</span>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                          {item.category || 'Personal'}
                        </span>
                      </td>

                      {/* Password Hint */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                        <div className="flex items-center space-x-2">
                          <span>{isRevealed ? item.passwordHint : '••••••••'}</span>
                          <button
                            onClick={() => toggleReveal(item.id)}
                            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition cursor-pointer"
                            title={isRevealed ? 'Hide Hint' : 'Reveal Hint'}
                          >
                            {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            onClick={() => copyToClipboard(item.passwordHint, hintKey)}
                            className="text-slate-400 hover:text-indigo-600 p-1 rounded-md transition cursor-pointer"
                            title="Copy Password Hint"
                          >
                            {copiedField === hintKey ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Recovery AC */}
                      <td className="py-3.5 px-4 font-mono font-extrabold text-indigo-700">
                        <div className="flex items-center space-x-1.5">
                          <span className="bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded-md">
                            {item.recoveryAccount}
                          </span>
                          <button
                            onClick={() => copyToClipboard(item.recoveryAccount, recKey)}
                            className="text-slate-400 hover:text-indigo-600 p-1 rounded-md transition cursor-pointer"
                            title="Copy Recovery AC"
                          >
                            {copiedField === recKey ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* Notes */}
                      <td className="py-3.5 px-4 text-slate-500 font-medium max-w-xs truncate">
                        {item.notes || '—'}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => handleOpenEditModal(item)}
                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                            title="Edit Credential"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id, item.accountName)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Add / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
                <KeyRound className="w-5 h-5 text-indigo-600" />
                <span>{editingItem ? 'Edit Credential' : 'Add New Credential'}</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Account Name / ID</label>
                <input
                  type="text"
                  required
                  value={formState.accountName}
                  onChange={(e) => setFormState({ ...formState, accountName: e.target.value })}
                  placeholder="e.g. sathunath666 or fb sathunath"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Password Hint</label>
                  <input
                    type="text"
                    required
                    value={formState.passwordHint}
                    onChange={(e) => setFormState({ ...formState, passwordHint: e.target.value })}
                    placeholder="e.g. Lvlv44"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Recovery Account</label>
                  <input
                    type="text"
                    required
                    value={formState.recoveryAccount}
                    onChange={(e) => setFormState({ ...formState, recoveryAccount: e.target.value })}
                    placeholder="e.g. 888"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Category</label>
                <select
                  value={formState.category}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      category: e.target.value as any,
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                >
                  <option value="Personal">Personal</option>
                  <option value="Social">Social</option>
                  <option value="Store">Store</option>
                  <option value="Business">Business</option>
                  <option value="Database">Database</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Notes / Description</label>
                <textarea
                  rows={2}
                  value={formState.notes}
                  onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                  placeholder="Optional notes about this account..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 font-semibold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold rounded-xl shadow-xs cursor-pointer"
                >
                  {editingItem ? 'Save Changes' : 'Add Credential'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
