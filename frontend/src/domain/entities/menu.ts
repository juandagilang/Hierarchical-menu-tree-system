export interface Menu {
  id: string;
  name: string;
  parent_id?: string | null;
  depth: number;
  order: number;
  children?: Menu[];
}

export interface MenuFormData {
  name: string;
  parent_id?: string | null;
  order: number;
}
