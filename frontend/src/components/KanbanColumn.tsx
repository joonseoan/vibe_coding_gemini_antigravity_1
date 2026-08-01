"use client";

import React, { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Plus, Edit2, Check, X } from "lucide-react";
import { ColumnData } from "@/types/kanban";
import { KanbanCard } from "./KanbanCard";

interface KanbanColumnProps {
  column: ColumnData;
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onOpenAddModal: (columnId: string, columnTitle: string) => void;
  onDeleteCard: (cardId: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  onRenameColumn,
  onOpenAddModal,
  onDeleteCard,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(column.title);

  const handleSaveTitle = () => {
    if (titleInput.trim() && titleInput.trim() !== column.title) {
      onRenameColumn(column.id, titleInput.trim());
    } else {
      setTitleInput(column.title);
    }
    setIsEditingTitle(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveTitle();
    } else if (e.key === "Escape") {
      setTitleInput(column.title);
      setIsEditingTitle(false);
    }
  };

  return (
    <div
      className="flex flex-col w-80 min-w-[320px] bg-[#032147]/60 backdrop-blur-md border border-[#209dd7]/20 rounded-2xl p-4 h-[calc(100vh-140px)] shadow-xl"
      data-testid={`column-${column.id}`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
        <div className="flex items-center space-x-2 flex-1 mr-2">
          {isEditingTitle ? (
            <div className="flex items-center space-x-1 w-full">
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSaveTitle}
                autoFocus
                className="w-full bg-[#021329] border border-[#209dd7] text-white text-sm font-semibold rounded px-2 py-1 focus:outline-none"
                data-testid={`column-title-input-${column.id}`}
              />
              <button
                onClick={handleSaveTitle}
                className="p-1 text-green-400 hover:text-green-300"
                title="Save column title"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setTitleInput(column.title);
                  setIsEditingTitle(false);
                }}
                className="p-1 text-red-400 hover:text-red-300"
                title="Cancel rename"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2 group flex-1 cursor-pointer">
              <h2
                onClick={() => setIsEditingTitle(true)}
                className="text-base font-bold text-white tracking-wide truncate hover:text-[#209dd7] transition-colors"
                title="Click to rename column"
                data-testid={`column-title-${column.id}`}
              >
                {column.title}
              </h2>
              <button
                onClick={() => setIsEditingTitle(true)}
                className="opacity-0 group-hover:opacity-100 text-[#888888] hover:text-[#209dd7] p-1 transition-opacity"
                title="Rename column"
                data-testid={`edit-column-btn-${column.id}`}
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#209dd7]/20 text-[#209dd7] border border-[#209dd7]/30">
            {column.cards.length}
          </span>
        </div>

        <button
          onClick={() => onOpenAddModal(column.id, column.title)}
          className="btn-purple p-1.5 rounded-lg flex items-center justify-center transition-all"
          title={`Add task to ${column.title}`}
          data-testid={`add-card-btn-${column.id}`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Column Droppable Body */}
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto pr-1 space-y-3 rounded-xl p-1 transition-colors ${
              snapshot.isDraggingOver ? "bg-[#209dd7]/10 ring-2 ring-[#209dd7]/30" : ""
            }`}
          >
            {column.cards.length === 0 ? (
              <div className="h-32 flex flex-col items-center justify-center text-center p-4 border-2 border-dashed border-white/5 rounded-xl">
                <p className="text-xs text-[#888888]">No tasks in this column</p>
                <button
                  onClick={() => onOpenAddModal(column.id, column.title)}
                  className="mt-2 text-xs text-[#209dd7] hover:underline"
                >
                  Add a task
                </button>
              </div>
            ) : (
              column.cards.map((card, index) => (
                <KanbanCard
                  key={card.id}
                  card={card}
                  index={index}
                  onDeleteCard={onDeleteCard}
                />
              ))
            )}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};
