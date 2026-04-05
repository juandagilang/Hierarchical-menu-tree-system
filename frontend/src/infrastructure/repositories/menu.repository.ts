import axios from 'axios';
import { Menu, MenuFormData } from '../../domain/entities';
import { IMenuRepository } from '../../domain/repositories';
import { menuApi, MenuApiResponse } from '../menuApi';

const mapApiToMenu = (api: MenuApiResponse): Menu => ({
    id: api.id,
    name: api.name,
    parent_id: api.parent_id || undefined,
    depth: api.depth,
    order: api.order,
    children: api.children ? api.children.map(mapApiToMenu) : [],
});

export class MenuRepository implements IMenuRepository {
    async getAll(): Promise<Menu[]> {
        const response = await menuApi.getAll();
        return response.data.map(mapApiToMenu);
    }

    async getById(id: string): Promise<Menu | null> {
        try {
            const response = await menuApi.getById(id);
            return mapApiToMenu(response.data);
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 404) {
                return null;
            }
            throw error;
        }
    }

    async create(data: MenuFormData): Promise<Menu> {
        const response = await menuApi.create({
            name: data.name,
            parent_id: data.parent_id || null,
            depth: data.parent_id ? 1 : 0,
            order: data.order,
        });
        return mapApiToMenu(response.data);
    }

    async update(id: string, data: MenuFormData): Promise<Menu> {
        const response = await menuApi.update(id, {
            name: data.name,
            parent_id: data.parent_id || null,
            depth: data.parent_id ? 1 : 0,
            order: data.order,
        });
        return mapApiToMenu(response.data);
    }

    async delete(id: string): Promise<void> {
        await menuApi.delete(id);
    }

    async getChildren(parentId: string): Promise<Menu[]> {
        const parent = await this.getById(parentId);
        return parent?.children || [];
    }

    async move(id: string, data: { parent_id?: string | null; order: number }): Promise<Menu> {
        const response = await menuApi.move(id, {
            parent_id: data.parent_id || null,
            order: data.order,
        });
        return mapApiToMenu(response.data);
    }
}
