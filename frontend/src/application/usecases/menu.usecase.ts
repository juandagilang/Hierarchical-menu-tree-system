import { Menu, MenuFormData } from '../../domain/entities';
import { IMenuRepository } from '../../domain/repositories';

export class GetAllMenusUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(): Promise<Menu[]> {
    return this.repository.getAll();
  }
}

export class GetMenuByIdUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(id: string): Promise<Menu | null> {
    return this.repository.getById(id);
  }
}

export class CreateMenuUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(data: MenuFormData): Promise<Menu> {
    return this.repository.create(data);
  }
}

export class UpdateMenuUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(id: string, data: MenuFormData): Promise<Menu> {
    return this.repository.update(id, data);
  }
}

export class DeleteMenuUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}

export class MoveMenuUseCase {
  constructor(private repository: IMenuRepository) {}

  async execute(id: string, parentId: string | null, order: number): Promise<Menu> {
    return this.repository.move(id, { parent_id: parentId || null, order });
  }
}
