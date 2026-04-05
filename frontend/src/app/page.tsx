'use client';

import { useEffect, useMemo } from 'react';
import { useMenu } from '@/presentation/hooks';
import { MenuDashboard, ToastContainer } from '@/presentation/components';
import { MenuRepository } from '@/infrastructure/repositories';

export default function Home() {
  const repository = useMemo(() => new MenuRepository(), []);
  
  const {
    menus,
    selectedMenu,
    expandedIds,
    isLoading,
    error,
    notifications,
    fetchMenus,
    selectMenu,
    toggleExpand,
    expandAll,
    createMenu,
    updateMenu,
    deleteMenu,
    moveMenu,
    removeNotification,
  } = useMenu({ repository });

  useEffect(() => {
    fetchMenus();
  }, [fetchMenus]);

  const handleAddChild = (parentId: string, name: string) => {
    createMenu(parentId, { name, order: 1 });
  };

  const handleAddRoot = (name: string) => {
    createMenu(null, { name, order: menus.length + 1 });
  };

  const handleSave = async (id: string, data: Parameters<typeof updateMenu>[1]) => {
    await updateMenu(id, data);
  };

  return (
    <>
      <MenuDashboard
        menus={menus}
        selectedMenu={selectedMenu}
        expandedIds={expandedIds}
        isLoading={isLoading}
        error={error}
        onFetchMenus={fetchMenus}
        onSelectMenu={selectMenu}
        onToggleExpand={toggleExpand}
        onExpandAll={expandAll}
        onAddChild={handleAddChild}
        onDelete={deleteMenu}
        onSave={handleSave}
        onAddRoot={handleAddRoot}
        onMove={moveMenu}
      />
      <ToastContainer notifications={notifications} onDismiss={removeNotification} />
    </>
  );
}
