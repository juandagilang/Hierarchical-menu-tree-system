'use client';

import { Menu } from '@/domain/entities';
import { SortableMenuItem } from './SortableMenuItem';

interface DndTreeProps {
  menus: Menu[];
  selectedId: string | null;
  expandedIds: Set<string>;
  onSelect: (menu: Menu) => void;
  onToggle: (id: string) => void;
  onRequestAddChild: (parentId: string) => void;
  onRequestDelete: (menu: Menu) => void;
  onCountChildren?: (menu: Menu) => number;
}

export function DndTree({
  menus,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  onRequestAddChild,
  onRequestDelete,
  onCountChildren,
}: DndTreeProps) {
  return (
    <div className="flex-1 overflow-auto py-2">
      {menus.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-sm">No menus yet</p>
          <p className="text-xs mt-1">Click &quot;Add Root Menu&quot; to start</p>
        </div>
      ) : (
        menus.map((menu, index) => (
          <SortableMenuItem
            key={menu.id}
            id={`menu-item-${menu.id}`}
            menu={menu}
            level={1}
            selectedId={selectedId}
            expandedIds={expandedIds}
            onSelect={onSelect}
            onToggle={onToggle}
            onRequestAddChild={onRequestAddChild}
            onRequestDelete={onRequestDelete}
            onCountChildren={onCountChildren}
            isLast={index === menus.length - 1}
            ancestorLines={[]}
          />
        ))
      )}
    </div>
  );
}