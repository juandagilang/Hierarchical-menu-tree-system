'use client';

import { useState } from 'react';
import { Menu, MenuFormData } from '@/domain/entities';
import { DndTree } from './DndTree';
import { ElementTree } from './ElementTree';
import { MenuForm } from './MenuForm';
import { Sidebar } from './Sidebar';
import { AddMenuModal } from './AddMenuModal';
import { DeleteConfirmationModal } from './DeleteConfirmationModal';
import { Breadcrumb, FolderIcon } from './Breadcrumb';
import { ActiveMenuDisplay, MenuPlainSelector, ExpandCollapseButtons } from './TreeViewHeader';

interface MenuDashboardProps {
  menus: Menu[];
  selectedMenu: Menu | null;
  expandedIds: Set<string>;
  isLoading: boolean;
  error: string | null;
  onFetchMenus: () => void;
  onSelectMenu: (menu: Menu | null) => void;
  onToggleExpand: (id: string) => void;
  onExpandAll: (expand: boolean) => void;
  onAddChild: (parentId: string, name: string) => void;
  onDelete: (id: string) => void;
  onSave: (id: string, data: MenuFormData) => void;
  onAddRoot: (name: string) => void;
  onMove: (id: string, parentId: string | null, order: number) => Promise<void>;
}

export function MenuDashboard({
  menus,
  selectedMenu,
  expandedIds,
  isLoading,
  error,
  onFetchMenus,
  onSelectMenu,
  onToggleExpand,
  onExpandAll,
  onAddChild,
  onDelete,
  onSave,
  onAddRoot,
  onMove,
}: MenuDashboardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('System');
  const [showTreeView, setShowTreeView] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [addModalParentId, setAddModalParentId] = useState<string | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteMenuData, setDeleteMenuData] = useState<{ menu: Menu; childCount: number } | null>(null);

  const [expandAllActive, setExpandAllActive] = useState(false);
  const [selectedSelectorId, setSelectedSelectorId] = useState<string | null>(null);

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

  const getSubtree = (menuId: string, items: Menu[]): Menu[] => {
    const menu = findMenuById(menuId, items);
    if (menu) {
      return [menu];
    }
    return [];
  };

  const getDisplayMenus = (): Menu[] => {
    if (!selectedSelectorId) return menus;
    return getSubtree(selectedSelectorId, menus);
  };

  const getAllMenuIds = (items: Menu[]): string[] => {
    return items.flatMap(item => [item.id, ...getAllMenuIds(item.children || [])]);
  };

  const handleExpandAll = () => {
    if (expandAllActive) {
      onExpandAll(false);
      setExpandAllActive(false);
    } else {
      onExpandAll(true);
      setExpandAllActive(true);
    }
  };

  const findMenuByName = (items: Menu[], name: string): Menu | null => {
    for (const item of items) {
      if (item.name === name) return item;
      if (item.children) {
        const found = findMenuByName(item.children, name);
        if (found) return found;
      }
    }
    return null;
  };

  const countMenus = (items: Menu[]): number => {
    return items.reduce((acc, item) => {
      return acc + 1 + countMenus(item.children || []);
    }, 0);
  };

  const getParentName = (menu: Menu, allMenus: Menu[]): string | undefined => {
    const findParent = (items: Menu[], targetId: string): string | undefined => {
      for (const item of items) {
        if (item.children) {
          for (const child of item.children) {
            if (child.id === targetId) {
              return item.name;
            }
          }
          const found = findParent(item.children, targetId);
          if (found) return found;
        }
      }
      return undefined;
    };
    
    return findParent(allMenus, menu.id);
  };

  const getMenuById = (id: string, items: Menu[] = menus): Menu | null => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children) {
        const found = getMenuById(id, item.children);
        if (found) return found;
      }
    }
    return null;
  };

  const countChildren = (menu: Menu): number => {
    if (!menu.children || menu.children.length === 0) return 0;
    return menu.children.reduce((acc, child) => acc + 1 + countChildren(child), 0);
  };

  const handleRequestAddChild = (parentId: string) => {
    setAddModalParentId(parentId);
    setShowAddModal(true);
  };

  const handleRequestAddRoot = () => {
    setAddModalParentId(null);
    setShowAddModal(true);
  };

  const handleAddMenuSubmit = (data: { name: string; order: number }) => {
    if (addModalParentId) {
      onAddChild(addModalParentId, data.name);
    } else {
      onAddRoot(data.name);
    }
    setShowAddModal(false);
  };

  const handleRequestDelete = (menu: Menu) => {
    setDeleteMenuData({ menu, childCount: countChildren(menu) });
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    if (deleteMenuData) {
      onDelete(deleteMenuData.menu.id);
      setShowDeleteModal(false);
      setDeleteMenuData(null);
    }
  };

  const totalMenus = countMenus(menus);
  const rootMenus = menus.length;
  const childMenus = totalMenus - rootMenus;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          activeMenu={activeMenu}
          onMenuClick={(menuName) => {
            setActiveMenu(menuName);
            if (menuName === 'Menus') {
              setShowTreeView(true);
              onSelectMenu(menus[0] || null);
            } else {
              setShowTreeView(false);
              const foundMenu = findMenuByName(menus, menuName);
              if (foundMenu) {
                onSelectMenu(foundMenu);
              }
            }
          }}
        />

        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'}`}>
          <div className="px-8 pt-8 pb-8">
            <Breadcrumb
              items={[
                { label: 'Home', icon: <FolderIcon /> },
                { label: 'Menus', icon: <FolderIcon />, isActive: true }
              ]}
            />

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-xl flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            <div className="grid grid-cols-5 gap-6">
              {/* Kiri: Vertical Stack (60%) */}
              <div className="col-span-3 space-y-6">
                {/* Active Menu Display */}
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                  <ActiveMenuDisplay activeMenuName={activeMenu} />
                </div>

                {/* Menu Plain Selector */}
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                  <MenuPlainSelector
                    menus={menus}
                    selectedSelectorId={selectedSelectorId}
                    onSelectSelector={setSelectedSelectorId}
                  />
                </div>

                {/* Expand/Collapse Buttons */}
                <ExpandCollapseButtons
                  expandAllActive={expandAllActive}
                  onExpandAll={handleExpandAll}
                />

                {/* DndTree */}
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Menu Hierarchy</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Tree view of all menus</p>
                    </div>
                  </div>
                  <ElementTree
                    menus={getDisplayMenus()}
                    selectedId={selectedMenu?.id || null}
                    expandedIds={expandedIds}
                    onSelect={(menu) => {
                      onSelectMenu(menu);
                    }}
                    onToggle={onToggleExpand}
                    onRequestAddChild={handleRequestAddChild}
                    onRequestDelete={handleRequestDelete}
                    onCountChildren={countChildren}
                    onExpandAll={onExpandAll}
                  />
                </div>
              </div>

              {/* Kanan: Menu Details (40%) */}
              <div className="col-span-2">
                {selectedMenu ? (
                  <div className="">
                    <MenuForm
                      menu={selectedMenu}
                      isEditing={true}
                      parentName={getParentName(selectedMenu, menus)}
                      allMenus={menus}
                      onSave={(id, data) => {
                        onSave(id, data);
                      }}
                      onCancel={() => {}}
                      onParentChange={(newParentId) => {
                        onMove(selectedMenu.id, newParentId, selectedMenu.order ?? 0);
                      }}
                    />
                  </div>
                ) : (
                  <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 text-center">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Select a Menu
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Choose a menu from the hierarchy to view its details
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      <AddMenuModal
        isOpen={showAddModal}
        parentId={addModalParentId}
        parentName={addModalParentId ? getMenuById(addModalParentId)?.name || null : null}
        onSubmit={handleAddMenuSubmit}
        onClose={() => setShowAddModal(false)}
      />

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        menuName={deleteMenuData?.menu.name || ''}
        childCount={deleteMenuData?.childCount || 0}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
