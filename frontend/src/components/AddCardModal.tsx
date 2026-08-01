"use client";

import React, { useState } from "react";
import { X, Plus } from "lucide-react";

interface AddCardModalProps {
  isOpen: boolean;
  columnTitle: string;
  onClose: () => void;
  onAddCard: (title: string, details: string) => void;
}

export const AddCardModal: React.FC<AddCardModalProps> = ({
  isOpen,
  columnTitle,
  onClose,
  onAddCard,
}) => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddCard(title, details);
    setTitle("");
    setDetails("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#021329]/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#032147] border border-[#209dd7]/40 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white">Add New Task</h2>
            <p className="text-xs text-[#888888]">
              Column: <span className="text-[#209dd7] font-medium">{columnTitle}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#888888] hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" data-testid="add-card-form">
          <div>
            <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wider mb-1.5">
              Task Title <span className="text-[#ecad0a]">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Implement user authentication"
              className="w-full px-3.5 py-2.5 bg-[#021329] border border-white/10 rounded-xl text-sm text-white placeholder-[#888888]/60 focus:outline-none focus:border-[#209dd7] focus:ring-1 focus:ring-[#209dd7] transition-all"
              data-testid="card-title-input"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#888888] uppercase tracking-wider mb-1.5">
              Details / Description
            </label>
            <textarea
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Add optional task context or technical specs..."
              className="w-full px-3.5 py-2.5 bg-[#021329] border border-white/10 rounded-xl text-sm text-white placeholder-[#888888]/60 focus:outline-none focus:border-[#209dd7] focus:ring-1 focus:ring-[#209dd7] transition-all resize-none"
              data-testid="card-details-input"
            />
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#888888] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-purple px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-[#753991]/30"
              data-testid="submit-card-btn"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
