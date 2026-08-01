"use client";

import React, { useState, useEffect } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { BoardData } from "@/types/kanban";
import { INITIAL_BOARD_DATA } from "@/lib/dummyData";
import { renameColumn, addCard, deleteCard, moveCard } from "@/lib/kanbanUtils";
import { Header } from "./Header";
import { KanbanColumn } from "./KanbanColumn";
import { AddCardModal } from "./AddCardModal";

export const KanbanBoard: React.FC = () => {
  const [board, setBoard] = useState<BoardData>(INITIAL_BOARD_DATA);
  const [isMounted, setIsMounted] = useState(false);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string>("");
  const [activeColumnTitle, setActiveColumnTitle] = useState<string>("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalCards = board.columns.reduce(
    (acc, col) => acc + col.cards.length,
    0
  );

  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    setBoard((prev) =>
      moveCard(
        prev,
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index
      )
    );
  };

  const handleRenameColumn = (columnId: string, newTitle: string) => {
    setBoard((prev) => renameColumn(prev, columnId, newTitle));
  };

  const handleOpenAddModal = (columnId: string, columnTitle: string) => {
    setActiveColumnId(columnId);
    setActiveColumnTitle(columnTitle);
    setIsModalOpen(true);
  };

  const handleAddCard = (title: string, details: string) => {
    if (!activeColumnId) return;
    setBoard((prev) => addCard(prev, activeColumnId, title, details));
  };

  const handleDeleteCard = (cardId: string) => {
    setBoard((prev) => deleteCard(prev, cardId));
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#021329]">
        <div className="flex items-center space-x-3 text-[#209dd7]">
          <div className="w-4 h-4 border-2 border-[#209dd7] border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-medium">Loading Kanban Workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#021329]">
      <Header totalCards={totalCards} totalColumns={board.columns.length} />

      <main className="flex-1 overflow-x-auto p-6">
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex space-x-6 pb-4 min-w-max items-start">
            {board.columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                onRenameColumn={handleRenameColumn}
                onOpenAddModal={handleOpenAddModal}
                onDeleteCard={handleDeleteCard}
              />
            ))}
          </div>
        </DragDropContext>
      </main>

      <AddCardModal
        isOpen={isModalOpen}
        columnTitle={activeColumnTitle}
        onClose={() => setIsModalOpen(false)}
        onAddCard={handleAddCard}
      />
    </div>
  );
};
