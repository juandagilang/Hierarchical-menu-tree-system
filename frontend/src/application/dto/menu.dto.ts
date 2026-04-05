import { Menu } from '../../domain/entities';

export interface MenuTreeItem extends Menu {
  children: MenuTreeItem[];
  expanded: boolean;
  level: number;
}

export interface MenuState {
  items: Menu[];
  selectedMenu: Menu | null;
  expandedIds: Set<string>;
  isLoading: boolean;
  error: string | null;
}
