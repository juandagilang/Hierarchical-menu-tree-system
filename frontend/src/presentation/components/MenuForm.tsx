'use client';

import { useState, useMemo } from 'react';
import { Menu, MenuFormData } from '@/domain/entities';

interface MenuFormProps {
  menu: Menu;
  isEditing: boolean;
  onSave: (id: string, data: MenuFormData) => void;
  onCancel: () => void;
  parentName?: string;
  allMenus: Menu[];
  onParentChange: (newParentId: string | null) => void;
}

const getAllDescendantIds = (menu: Menu): string[] => {
  if (!menu.children || menu.children.length === 0) return [];
  return menu.children.flatMap(child => [child.id, ...getAllDescendantIds(child)]);
};

const getMenuPath = (menuId: string, menus: Menu[], path: string[] = []): string[] | null => {
  for (const menu of menus) {
    if (menu.id === menuId) {
      return [...path, menu.name];
    }
    if (menu.children && menu.children.length > 0) {
      const result = getMenuPath(menuId, menu.children, [...path, menu.name]);
      if (result) return result;
    }
  }
  return null;
};

const flattenMenus = (menus: Menu[], result: Menu[] = []): Menu[] => {
  for (const menu of menus) {
    result.push(menu);
    if (menu.children && menu.children.length > 0) {
      flattenMenus(menu.children, result);
    }
  }
  return result;
};

export function MenuForm({ 
  menu, 
  isEditing, 
  onSave, 
  onCancel, 
  parentName, 
  allMenus,
  onParentChange 
}: MenuFormProps) {
  const [name, setName] = useState(menu?.name ?? '');
  const [selectedParentId, setSelectedParentId] = useState<string>(menu?.parent_id || '');

  const descendantIds = useMemo(() => getAllDescendantIds(menu), [menu]);
  const excludedIds = useMemo(() => new Set([menu.id, ...descendantIds]), [menu.id, descendantIds]);

  const availableParents = useMemo(() => {
    const flatMenus = flattenMenus(allMenus);
    return flatMenus.filter(m => !excludedIds.has(m.id));
  }, [allMenus, excludedIds]);

  const formData: MenuFormData = {
    name,
    parent_id: selectedParentId || null,
    order: menu?.order ?? 0,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(menu.id, formData);
  };

  const handleParentChange = (newParentId: string) => {
    setSelectedParentId(newParentId);
    onParentChange(newParentId || null);
  };

  return (
    <div className="overflow-hidden">
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Menu ID
            </label>
            <input
              type="text"
              value={menu.id}
              readOnly
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-100 dark:bg-gray-600 text-gray-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Depth
            </label>
            <input
              type="text"
              value={menu.depth}
              readOnly
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-100 dark:bg-gray-600 text-gray-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Parent Menu
            </label>
            <select
              value={selectedParentId}
              onChange={(e) => handleParentChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">-- Root (No Parent) --</option>
              {availableParents.map(m => {
                const path = getMenuPath(m.id, allMenus);
                const pathString = path ? path.join(' > ') : m.name;
                return (
                  <option key={m.id} value={m.id}>
                    {pathString}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Enter menu name"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-[#0051AF] text-white font-medium rounded-xl hover:bg-[#00409A] transition-all"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
