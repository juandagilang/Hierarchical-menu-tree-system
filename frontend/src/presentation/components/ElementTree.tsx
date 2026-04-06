'use client';

import { useState, useMemo, memo } from 'react';
import { Menu } from '@/domain/entities';

interface ElementTreeProps {
  menus: Menu[];
  selectedId: string | null;
  expandedIds: Set<string>;
  onSelect: (menu: Menu) => void;
  onToggle: (id: string) => void;
  onRequestAddChild: (parentId: string) => void;
  onRequestDelete: (menu: Menu) => void;
  onExpandAll: (expand: boolean) => void;
  onCountChildren?: (menu: Menu) => number;
}

const FolderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M10 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6H12L10 4Z" />
  </svg>
);

const ChevronRightIcon = ({ expanded, className }: { expanded: boolean; className?: string }) => (
  <svg
    className={`${className} transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path fillRule="evenodd" d="M7 5l5 5-5 5V5z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const DeleteIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const findMenuById = (id: string, items: Menu[]): Menu | null => {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findMenuById(id, item.children);
      if (found) return found;
    }
  }
  return null;
};

interface TreeNodeProps {
  menu: Menu;
  level: number;
  selectedId: string | null;
  expandedIds: Set<string>;
  onSelect: (menu: Menu) => void;
  onToggle: (id: string) => void;
  onRequestAddChild: (parentId: string) => void;
  onRequestDelete: (menu: Menu) => void;
  onCountChildren?: (menu: Menu) => number;
  isLast: boolean;
  ancestorIsLast: boolean[];
}

const TreeNode = memo(function TreeNode({
  menu,
  level,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  onRequestAddChild,
  onRequestDelete,
  onCountChildren,
  isLast,
  ancestorIsLast,
}: TreeNodeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const hasChildren = menu.children && menu.children.length > 0;
  const isSelected = selectedId === menu.id;
  const isExpanded = expandedIds.has(menu.id);
  const childCount = onCountChildren ? onCountChildren(menu) : 0;

  return (
    <div className="relative">
      <div
        className={`
          group relative flex items-center py-2 px-3 cursor-pointer transition-colors duration-150
          ${isSelected ? 'bg-[#2563eb] text-white' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'}
        `}
        style={{ paddingLeft: `${level * 24 + 12}px` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {ancestorIsLast.map((isLastAncestor, index) => (
          <div
            key={`line-${index}`}
            className={`absolute w-px bg-gray-200 dark:bg-gray-600 ${isLastAncestor ? 'h-1/2 top-0' : 'h-full top-0'}`}
            style={{ left: `${index * 24 + 16}px` }}
          />
        ))}

        {level > 0 && (
          <div className="absolute w-px bg-gray-200 dark:bg-gray-600" style={{ left: `${level * 24 + 8}px`, top: isLast ? '0' : '0', height: isLast ? '50%' : '100%' }} />
        )}
        {level > 0 && (
          <div className="absolute h-px bg-gray-200 dark:bg-gray-600" style={{ left: `${level * 24 + 8}px`, top: '50%', width: '8px' }} />
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) onToggle(menu.id);
          }}
          className={`relative z-10 w-5 h-5 flex items-center justify-center mr-2 flex-shrink-0 ${
            hasChildren ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {hasChildren ? (
            <ChevronRightIcon expanded={isExpanded} className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
          ) : (
            <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-gray-300 dark:bg-gray-500'}`} />
          )}
        </button>

        <div className={`mr-2 flex-shrink-0 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
          {hasChildren ? (
            <FolderIcon className="w-4 h-4" />
          ) : (
            <span className="w-3.5 h-3.5 block" />
          )}
        </div>

        <div
          className="flex-1 min-w-0"
          onClick={() => onSelect(menu)}
        >
          <span className={`text-sm font-medium block truncate ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-200'}`}>
            {menu.name}
          </span>
        </div>

        {childCount > 0 && (
          <span className={`text-xs mr-2 ${isSelected ? 'text-white/70' : 'text-gray-400'}`}>
            ({childCount})
          </span>
        )}

        <div className={`custom-actions flex items-center gap-1 mr-2 ${isHovered && !isSelected ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRequestAddChild(menu.id);
            }}
            className="p-1 rounded hover:bg-blue-100 text-blue-600 dark:hover:bg-blue-900/30"
            title="Add Child"
          >
            <PlusIcon />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRequestDelete(menu);
            }}
            className="p-1 rounded hover:bg-red-100 text-red-600 dark:hover:bg-red-900/30"
            title="Delete"
          >
            <DeleteIcon />
          </button>
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div className="el-tree-node__children">
          {menu.children!.sort((a, b) => a.order - b.order).map((child, index) => (
            <TreeNode
              key={child.id}
              menu={child}
              level={level + 1}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onSelect={onSelect}
              onToggle={onToggle}
              onRequestAddChild={onRequestAddChild}
              onRequestDelete={onRequestDelete}
              onCountChildren={onCountChildren}
              isLast={index === menu.children!.length - 1}
              ancestorIsLast={[...ancestorIsLast, isLast]}
            />
          ))}
        </div>
      )}
    </div>
  );
});

export function ElementTree({
  menus,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  onRequestAddChild,
  onRequestDelete,
  onExpandAll,
  onCountChildren,
}: ElementTreeProps) {
  const [allExpanded, setAllExpanded] = useState(false);

  const sortedMenus = useMemo(() => {
    return [...menus].sort((a, b) => a.order - b.order);
  }, [menus]);

  const handleExpandAll = () => {
    const newState = !allExpanded;
    setAllExpanded(newState);
    onExpandAll(newState);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {menus.length} root menu{menus.length !== 1 ? 's' : ''}
        </span>
        <button
          onClick={handleExpandAll}
          className={`
            el-button el-button--small px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150
            ${allExpanded
              ? 'bg-[#2563eb] text-white border border-[#2563eb] hover:bg-[#1d4ed8]'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600'
            }
          `}
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      {menus.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-500 dark:text-gray-400">
          <svg className="w-16 h-16 mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <p className="text-sm">No menus yet</p>
          <p className="text-xs mt-1">Click "Add Root Menu" to start</p>
        </div>
      ) : (
        <div className="el-tree overflow-auto py-2">
          {sortedMenus.map((menu, index) => (
            <TreeNode
              key={menu.id}
              menu={menu}
              level={1}
              selectedId={selectedId}
              expandedIds={expandedIds}
              onSelect={onSelect}
              onToggle={onToggle}
              onRequestAddChild={onRequestAddChild}
              onRequestDelete={onRequestDelete}
              onCountChildren={onCountChildren}
              isLast={index === sortedMenus.length - 1}
              ancestorIsLast={[]}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ElementTree;
