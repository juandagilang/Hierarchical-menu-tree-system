'use client';

import { Menu } from '@/domain/entities';
import { FolderIcon } from './Breadcrumb';

interface ActiveMenuDisplayProps {
  activeMenuName: string;
}

export function ActiveMenuDisplay({ activeMenuName }: ActiveMenuDisplayProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-[#0051AF] rounded-lg flex items-center justify-center">
        <FolderIcon className="w-5 h-5 text-white" />
      </div>
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
        {activeMenuName}
      </h2>
    </div>
  );
}

interface MenuPlainSelectorProps {
  menus: Menu[];
  selectedSelectorId: string | null;
  onSelectSelector: (menuId: string | null) => void;
}

export function MenuPlainSelector({
  menus,
  selectedSelectorId,
  onSelectSelector,
}: MenuPlainSelectorProps) {
  const getMenusWithChildren = (items: Menu[]): Menu[] => {
    const result: Menu[] = [];
    
    for (const item of items) {
      if (item.children && item.children.length > 0) {
        result.push(item);
        result.push(...getMenusWithChildren(item.children));
      }
    }
    
    return result;
  };

  const menusWithChildren = getMenusWithChildren(menus);
  const selectedMenuName = selectedSelectorId 
    ? menusWithChildren.find(m => m.id === selectedSelectorId)?.name 
    : null;

  return (
    <div>
      <div className="mb-4">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Menu
        </span>
      </div>

      <div className="relative">
        <select
          value={selectedSelectorId || ''}
          onChange={(e) => {
            const value = e.target.value;
            onSelectSelector(value || null);
          }}
          className="w-full px-4 py-2.5 pr-10 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm appearance-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        >
          <option value="">Select a menu to filter...</option>
          {menusWithChildren.map(menu => (
            <option key={menu.id} value={menu.id}>
              {menu.name} ({menu.children?.length || 0})
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {selectedSelectorId && (
        <div className="mt-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span>Filtering:</span>
          <span className="font-medium text-gray-700 dark:text-gray-300">{selectedMenuName}</span>
          <button
            onClick={() => onSelectSelector(null)}
            className="ml-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

interface ExpandCollapseButtonsProps {
  expandAllActive: boolean;
  onExpandAll: () => void;
}

export function ExpandCollapseButtons({ expandAllActive, onExpandAll }: ExpandCollapseButtonsProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <button
        onClick={onExpandAll}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          expandAllActive
            ? 'bg-black text-white'
            : 'bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
        }`}
      >
        Expand All
      </button>
      <button
        onClick={onExpandAll}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
          !expandAllActive
            ? 'bg-black text-white'
            : 'bg-white dark:bg-gray-700 text-black dark:text-white border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
        }`}
      >
        Collapse All
      </button>
    </div>
  );
}

interface TreeViewHeaderProps {
  activeMenuName: string;
  menus: Menu[];
  expandAllActive: boolean;
  selectedSelectorId: string | null;
  onExpandAll: () => void;
  onSelectSelector: (menuId: string | null) => void;
}

export function TreeViewHeader({
  activeMenuName,
  menus,
  expandAllActive,
  selectedSelectorId,
  onExpandAll,
  onSelectSelector,
}: TreeViewHeaderProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-6">
      <ActiveMenuDisplay activeMenuName={activeMenuName} />
      <MenuPlainSelector
        menus={menus}
        selectedSelectorId={selectedSelectorId}
        onSelectSelector={onSelectSelector}
      />
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <ExpandCollapseButtons
          expandAllActive={expandAllActive}
          onExpandAll={onExpandAll}
        />
      </div>
    </div>
  );
}
