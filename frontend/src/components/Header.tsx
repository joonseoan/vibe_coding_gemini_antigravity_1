"use client";
import React from "react";
import { LayoutGrid, Layers } from "lucide-react";

interface HeaderProps {
  totalCards: number;
  totalColumns: number;
}

export const Header: React.FC<HeaderProps> = ({ totalCards, totalColumns }) => {
  return (
    <header className="sticky top-0 z-30 bg-[#032147]/90 backdrop-blur-md border-b border-[#209dd7]/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#753991] to-[#032147] border border-[#ecad0a]/40 flex items-center justify-center shadow-md">
            <LayoutGrid className="w-5 h-5 text-[#ecad0a]" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Kanban Project Manager
            </h1>
            <p className="text-xs text-[#888888]">
              Single Board Management Workspace
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#021329]/80 border border-[#209dd7]/30 text-xs">
            <Layers className="w-3.5 h-3.5 text-[#209dd7]" />
            <span className="text-[#888888]">Columns:</span>
            <span className="font-semibold text-white">{totalColumns}</span>
          </div>

          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#021329]/80 border border-[#ecad0a]/30 text-xs">
            <span className="w-2 h-2 rounded-full bg-[#ecad0a]"></span>
            <span className="text-[#888888]">Total Tasks:</span>
            <span className="font-semibold text-[#ecad0a]">{totalCards}</span>
          </div>
        </div>
      </div>
      <div className="accent-line-yellow w-full" />
    </header>
  );
};
