'use client';

import { useState } from 'react';
import { Menu, MenuFormData } from '@/domain/entities';

interface MenuFormProps {
  menu: Menu;
  isEditing: boolean;
  onSave: (id: string, data: MenuFormData) => void;
  onCancel: () => void;
  parentName?: string;
}

export function MenuForm({ menu, isEditing, onSave, onCancel, parentName }: MenuFormProps) {
  const [name, setName] = useState(menu?.name ?? '');

  const formData: MenuFormData = {
    name,
    parent_id: menu?.parent_id ?? null,
    order: menu?.order ?? 0,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(menu.id, formData);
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
              Parent Data
            </label>
            <input
              type="text"
              value={parentName || '-'}
              readOnly
              className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-100 dark:bg-gray-600 text-gray-500"
            />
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
          </div>
        </form>
      </div>
    </div>
  );
}
