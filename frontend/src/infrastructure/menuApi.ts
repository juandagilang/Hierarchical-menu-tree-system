import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
});

export interface MenuApiResponse {
    id: string;
    name: string;
    parent_id: string | null;
    depth: number;
    order: number;
    children: MenuApiResponse[];
}

export interface CreateMenuDto {
    name: string;
    parent_id?: string | null;
    depth: number;
    order: number;
}

export interface UpdateMenuDto {
    name: string;
    parent_id?: string | null;
    depth: number;
    order: number;
}

export interface MoveMenuDto {
    parent_id?: string | null;
    order: number;
}

export const menuApi = {
    getAll: () => api.get<MenuApiResponse[]>("/menus"),
    getById: (id: string) => api.get<MenuApiResponse>(`/menus/${id}`),
    create: (data: CreateMenuDto) => api.post<MenuApiResponse>("/menus", data),
    update: (id: string, data: UpdateMenuDto) => api.put<MenuApiResponse>(`/menus/${id}`, data),
    delete: (id: string) => api.delete(`/menus/${id}`),
    move: (id: string, data: MoveMenuDto) => api.patch<MenuApiResponse>(`/menus/${id}/move`, data),
};
