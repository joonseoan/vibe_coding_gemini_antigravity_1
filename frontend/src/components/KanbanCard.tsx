"use client";

import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Trash2, GripVertical, Calendar } from "lucide-react";
import { CardItem } from "@/types/kanban";

interface KanbanCardProps {
  card: CardItem;
  index: number;
  onDeleteCard: (cardId: string) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({
  card,
  index,
  onDeleteCard,
}) => {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={{
            ...provided.draggableProps.style,
          }}
          className={`group relative rounded-xl p-4 transition-all duration-200 ${
            snapshot.isDragging
              ? "bg-[#072e61] border-2 border-[#ecad0a] shadow-2xl shadow-[#ecad0a]/20 scale-[1.02] z-50"
              : "glass-card"
          }`}
          data-testid={`card-${card.id}`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-start gap-2 flex-1">
              <div
                {...provided.dragHandleProps}
                className="mt-0.5 text-[#888888] hover:text-[#209dd7] cursor-grab active:cursor-grabbing p-0.5 rounded transition-colors"
                title="Drag card"
                data-testid={`drag-handle-${card.id}`}
              >
                <GripVertical className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-white text-sm leading-snug break-words">
                {card.title}
              </h3>
            </div>

            <button
              onClick={() => onDeleteCard(card.id)}
              className="text-[#888888] hover:text-red-400 p-1 rounded-md hover:bg-red-500/10 transition-colors opacity-80 group-hover:opacity-100"
              title="Delete task"
              aria-label={`Delete card ${card.title}`}
              data-testid={`delete-card-${card.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {card.details && (
            <p className="text-xs text-[#888888] line-clamp-3 mb-3 pl-6 leading-relaxed">
              {card.details}
            </p>
          )}

          <div className="flex items-center justify-between text-[11px] text-[#888888] pt-2 border-t border-white/5 pl-6">
            <div className="flex items-center space-x-1 text-[#209dd7]">
              <Calendar className="w-3 h-3" />
              <span>{card.createdAt}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#032147] text-[#888888] border border-white/5">
              Task
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
};
