'use client';

import { useState, useCallback, useMemo } from 'react';
import { Menu, MenuFormData } from '@/domain/entities';
import { IMenuRepository } from '@/domain/repositories';
import {
  GetAllMenusUseCase,
  CreateMenuUseCase,
  UpdateMenuUseCase,
  DeleteMenuUseCase,
  MoveMenuUseCase,
} from '@/application/usecases';
import { Notification } from '@/presentation/components/Toast';

interface UseMenuOptions {
  repository: IMenuRepository;
}

export function useMenu({ repository }: UseMenuOptions) {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const getAllMenusUseCase = useMemo(
    () => new GetAllMenusUseCase(repository),
    [repository]
  );

  const createMenuUseCase = useMemo(
    () => new CreateMenuUseCase(repository),
    [repository]
  );

  const updateMenuUseCase = useMemo(
    () => new UpdateMenuUseCase(repository),
    [repository]
  );

  const deleteMenuUseCase = useMemo(
    () => new DeleteMenuUseCase(repository),
    [repository]
  );

  const moveMenuUseCase = useMemo(
    () => new MoveMenuUseCase(repository),
    [repository]
  );

  const fetchMenus = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getAllMenusUseCase.execute();
      setMenus(result);
      const ids = result.map(m => m.id);
      setExpandedIds(new Set(ids));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch menus');
    } finally {
      setIsLoading(false);
    }
  }, [getAllMenusUseCase]);

  const selectMenu = useCallback((menu: Menu | null) => {
    setSelectedMenu(menu);
  }, []);

  const toggleExpand = useCallback((id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const getAllMenuIds = (items: Menu[]): string[] => {
    return items.flatMap(item => [item.id, ...getAllMenuIds(item.children || [])]);
  };

  const expandAll = useCallback((expand: boolean) => {
    if (expand) {
      const allIds = getAllMenuIds(menus);
      setExpandedIds(new Set(allIds));
    } else {
      setExpandedIds(new Set());
    }
  }, [menus]);

  const createMenu = useCallback(
    async (parentId: string | null, data: MenuFormData) => {
      setIsLoading(true);
      setError(null);
      try {
        const formData = { ...data, parent_id: parentId };
        await createMenuUseCase.execute(formData);
        await fetchMenus();
        addNotification(`Menu "${data.name}" created successfully`, 'success');
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create menu';
        setError(message);
        addNotification(message, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [createMenuUseCase, fetchMenus, addNotification]
  );

  const updateMenu = useCallback(
    async (id: string, data: MenuFormData) => {
      setIsLoading(true);
      setError(null);
      try {
        await updateMenuUseCase.execute(id, data);
        await fetchMenus();
        addNotification(`Menu "${data.name}" updated successfully`, 'success');
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update menu';
        setError(message);
        addNotification(message, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [updateMenuUseCase, fetchMenus, addNotification]
  );

  const deleteMenu = useCallback(
    async (id: string) => {
      setIsLoading(true);
      setError(null);
      try {
        await deleteMenuUseCase.execute(id);
        if (selectedMenu?.id === id) {
          setSelectedMenu(null);
        }
        await fetchMenus();
        addNotification('Menu deleted successfully', 'success');
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete menu';
        setError(message);
        addNotification(message, 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [deleteMenuUseCase, fetchMenus, selectedMenu, addNotification]
  );

  const moveMenu = useCallback(
    async (id: string, parentId: string | null, order: number) => {
      setIsLoading(true);
      setError(null);
      try {
        await moveMenuUseCase.execute(id, parentId, order);
        await fetchMenus();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to move menu');
      } finally {
        setIsLoading(false);
      }
    },
    [moveMenuUseCase, fetchMenus]
  );

  return {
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
  };
}
