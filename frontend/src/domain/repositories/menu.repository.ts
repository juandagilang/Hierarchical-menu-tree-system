import { Menu, MenuFormData } from '../entities/menu';

export interface IMenuRepository {
  getAll(): Promise<Menu[]>;
  getById(id: string): Promise<Menu | null>;
  create(data: MenuFormData): Promise<Menu>;
  update(id: string, data: MenuFormData): Promise<Menu>;
  delete(id: string): Promise<void>;
  getChildren(parentId: string): Promise<Menu[]>;
  move(id: string, data: { parent_id?: string | null; order: number }): Promise<Menu>;
}
