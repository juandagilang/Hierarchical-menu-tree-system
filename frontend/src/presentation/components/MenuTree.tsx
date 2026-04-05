'use client';

import { Menu } from '@/domain/entities';

interface MenuTreeProps {
  menus: Menu[];
  selectedId: string | null;
  expandedIds: Set<string>;
  onSelect: (menu: Menu) => void;
  onToggle: (id: string) => void;
  onRequestAddChild: (parentId: string) => void;
  onRequestDelete: (menu: Menu) => void;
}

export function MenuTree({
  menus,
  selectedId,
  expandedIds,
  onSelect,
  onToggle,
  onRequestAddChild,
  onRequestDelete,
}: MenuTreeProps) {
  const renderMenu = (menu: Menu, level: number = 0) => {
    const hasChildren = menu.children && menu.children.length > 0;
    const isExpanded = expandedIds.has(menu.id);
    const isSelected = selectedId === menu.id;

    return (
      <div key={menu.id}>
        <div
          className={`group flex items-center gap-2 py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 ${
            isSelected
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
              : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          style={{ paddingLeft: `${level * 16 + 12}px` }}
        >
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggle(menu.id);
              }}
              className={`w-5 h-5 flex items-center justify-center rounded text-xs transition-colors ${
                isSelected
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {isExpanded ? '▼' : '▶'}
            </button>
          ) : (
            <span className="w-5 h-5 flex items-center justify-center">
              <svg className={`w-4 h-4 ${isSelected ? 'text-blue-200' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          )}

          <div className="flex-1 min-w-0" onClick={() => onSelect(menu)}>
            <span className={`font-medium truncate block ${isSelected ? 'text-white' : 'text-gray-700 dark:text-gray-200'}`}>
              {menu.name}
            </span>
          </div>

          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRequestAddChild(menu.id);
              }}
              className={`p-1.5 rounded-md transition-colors ${
                isSelected
                  ? 'hover:bg-blue-500 text-blue-200 hover:text-white'
                  : 'hover:bg-green-100 text-green-600 dark:hover:bg-green-900/30'
              }`}
              title="Add Child"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRequestDelete(menu);
              }}
              className={`p-1.5 rounded-md transition-colors ${
                isSelected
                  ? 'hover:bg-blue-500 text-blue-200 hover:text-white'
                  : 'hover:bg-red-100 text-red-600 dark:hover:bg-red-900/30'
              }`}
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="border-l-2 border-gray-200 dark:border-gray-700 ml-6 my-1">
            {menu.children!
              .sort((a, b) => a.order - b.order)
              .map(child => renderMenu(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-auto p-3 space-y-1">
      {menus.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          <p className="text-sm">No menus yet</p>
          <p className="text-xs mt-1">Click &quot;Add Root Menu&quot; to start</p>
        </div>
      ) : (
        menus
          .sort((a, b) => a.order - b.order)
          .map(menu => renderMenu(menu))
      )}
    </div>
  );
}
