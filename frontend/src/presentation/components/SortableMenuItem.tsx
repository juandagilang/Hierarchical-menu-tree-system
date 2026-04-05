'use client';

import { memo, useState } from 'react';
import { Menu } from '@/domain/entities';

interface SortableMenuItemProps {
  id: string;
  menu: Menu;
  level: number;
  selectedId: string | null;
  expandedIds: Set<string>;
  onSelect: (menu: Menu) => void;
  onToggle: (id: string) => void;
  onRequestAddChild: (parentId: string) => void;
  onRequestDelete: (menu: Menu) => void;
  isLast?: boolean;
  ancestorLines?: boolean[];
  onCountChildren?: (menu: Menu) => number;
}

const FolderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6H12L10 4Z" />
  </svg>
);

const INDENT = 24;  // px per level
const LINE_X = 16; // distance from left edge of indent block to line center

export const SortableMenuItem = memo(function SortableMenuItem({
  menu,
  level,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  onRequestAddChild,
  onRequestDelete,
  onCountChildren,
  isLast = false,
  ancestorLines = [],
}: SortableMenuItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const hasChildren = menu.children && menu.children.length > 0;
  const isSelected = selectedId === menu.id;
  const isExpanded = expandedIds.has(menu.id);

  return (
    <div className="relative flex flex-col">

      {/* ── ROW ── */}
      <div
        className={`
          group relative flex items-center py-1.5 cursor-pointer
          ${isSelected ? 'bg-[#2563EB] text-white' : 'hover:bg-gray-50'}
        `}
        style={{ paddingLeft: `${level * INDENT}px` }}
        onClick={() => onSelect(menu)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* ── ANCESTOR PASS-THROUGH LINES ──
            Each ancestor that is NOT the last sibling at its level
            draws a full-height vertical line through this row. */}
        {ancestorLines.map((needsLine, i) =>
          needsLine ? (
            <div
              key={`ancestor-${i}`}
              className="absolute w-px bg-gray-300 dark:bg-gray-400"
              style={{
                left: `${(i + 1) * INDENT - LINE_X}px`,
                top: 0,
                bottom: 0,
              }}
            />
          ) : null
        )}

        {/* ── CURRENT LEVEL LINES ──
            Vertical: full height if not last, half height if last (stops at connector)
            Horizontal: connects vertical line to the icon */}
        {level > 0 && (
          <>
            <div
              className={`absolute w-px ${isSelected ? 'bg-white/40' : 'bg-gray-300 dark:bg-gray-400'}`}
              style={{
                left: `${level * INDENT - LINE_X}px`,
                top: 0,
                bottom: isLast ? '50%' : 0,
              }}
            />
            <div
              className={`absolute h-px ${isSelected ? 'bg-white/40' : 'bg-gray-300 dark:bg-gray-400'}`}
              style={{
                left: `${level * INDENT - LINE_X}px`,
                width: `${LINE_X}px`,
                top: '50%',
              }}
            />
          </>
        )}

        {/* TOGGLE */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) onToggle(menu.id);
          }}
          className="relative z-10 w-4 h-4 flex items-center justify-center mr-1"
        >
          {hasChildren ? (
            <svg
              className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''} ${isSelected ? 'text-white' : 'text-gray-400'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M7 5l5 5-5 5V5z" />
            </svg>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          )}
        </button>

        {/* ICON */}
        <div className={`mr-2 ${isSelected ? 'text-white' : 'text-gray-500'}`}>
          {hasChildren && <FolderIcon className="w-4 h-4" />}
        </div>

        {/* LABEL */}
        <span className="text-sm flex-1 truncate">{menu.name}</span>

        {/* ACTION BUTTONS */}
        {isHovered && !isSelected && (
          <div className="flex items-center gap-1 mr-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRequestAddChild(menu.id);
              }}
              className="p-1 rounded hover:bg-blue-100 text-blue-600"
              title="Add Child"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRequestDelete(menu);
              }}
              className="p-1 rounded hover:bg-red-100 text-red-600"
              title="Delete"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* ── CHILDREN ── */}
      {hasChildren && isExpanded && (
        <div className="flex flex-col">
          {menu.children!.map((child, index) => {
            const childIsLast = index === menu.children!.length - 1;
            return (
              <SortableMenuItem
                key={child.id}
                id={child.id}
                menu={child}
                level={level + 1}
                selectedId={selectedId}
                expandedIds={expandedIds}
                onSelect={onSelect}
                onToggle={onToggle}
                onRequestAddChild={onRequestAddChild}
                onRequestDelete={onRequestDelete}
                onCountChildren={onCountChildren}
                isLast={childIsLast}
                ancestorLines={[...ancestorLines, !isLast]}
              />
            );
          })}
        </div>
      )}
    </div>
  );
});