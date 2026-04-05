package service

import (
	"backend/internal/domain/entities"
	"backend/internal/domain/repository"
	"backend/internal/domain/service"
	"context"
	"errors"
	"sort"

	"github.com/google/uuid"
)

type menuServiceImpl struct {
	menuRepo repository.MenuRepository
}

func NewMenuService(menuRepo repository.MenuRepository) service.MenuService {
	return &menuServiceImpl{menuRepo: menuRepo}
}

func (s *menuServiceImpl) CreateMenu(ctx context.Context, input service.CreateMenuInput) (*entities.Menu, error) {
	depth := 0

	if input.ParentID != nil {
		parentID, err := uuid.Parse(*input.ParentID)
		if err != nil {
			return nil, err
		}

		parent, err := s.menuRepo.GetByID(ctx, parentID.String())
		if err != nil {
			return nil, err
		}
		depth = parent.Depth + 1
	}

	menu := &entities.Menu{
		Name:  input.Name,
		Depth: depth,
		Order: input.Order,
	}

	if input.ParentID != nil {
		parentID, err := uuid.Parse(*input.ParentID)
		if err != nil {
			return nil, err
		}
		menu.ParentID = &parentID
	}

	if err := s.menuRepo.Create(ctx, menu); err != nil {
		return nil, err
	}

	return menu, nil
}

func (s *menuServiceImpl) GetMenuByID(ctx context.Context, id string) (*entities.Menu, error) {
	return s.menuRepo.GetByID(ctx, id)
}

func (s *menuServiceImpl) GetAllMenus(ctx context.Context) ([]service.MenuTreeResponse, error) {
	menus, err := s.menuRepo.GetAll(ctx)
	if err != nil {
		return nil, err
	}

	return buildMenuTree(menus), nil
}

func (s *menuServiceImpl) UpdateMenu(ctx context.Context, id string, input service.UpdateMenuInput) (*entities.Menu, error) {
	menu, err := s.menuRepo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}

	menu.Name = input.Name
	menu.Order = input.Order

	if input.ParentID != nil {
		parentID, err := uuid.Parse(*input.ParentID)
		if err != nil {
			return nil, err
		}
		menu.ParentID = &parentID

		parent, err := s.menuRepo.GetByID(ctx, parentID.String())
		if err != nil {
			return nil, err
		}
		menu.Depth = parent.Depth + 1
	} else {
		menu.ParentID = nil
		menu.Depth = 0
	}

	if err := s.menuRepo.Update(ctx, menu); err != nil {
		return nil, err
	}

	return menu, nil
}

func (s *menuServiceImpl) DeleteMenu(ctx context.Context, id string) error {
	return s.menuRepo.Delete(ctx, id)
}

func buildMenuTree(menus []entities.Menu) []service.MenuTreeResponse {
	nodeMap := make(map[string]*service.MenuTreeResponse)
	var roots []*service.MenuTreeResponse

	for _, m := range menus {
		node := &service.MenuTreeResponse{
			ID:       m.ID.String(),
			Name:     m.Name,
			Order:    m.Order,
			Children: []*service.MenuTreeResponse{},
		}
		nodeMap[m.ID.String()] = node
	}

	for _, m := range menus {
		if m.ParentID == nil {
			roots = append(roots, nodeMap[m.ID.String()])
		} else {
			parentID := m.ParentID.String()
			parent := nodeMap[parentID]
			child := nodeMap[m.ID.String()]
			if parent != nil && child != nil {
				parent.Children = append(parent.Children, child)
			}
		}
	}

	var result []service.MenuTreeResponse
	for _, root := range roots {
		sort.Slice(root.Children, func(i, j int) bool {
			return root.Children[i].Order < root.Children[j].Order
		})
		calculateDepth(root, 0)
		result = append(result, *root)
	}

	sort.Slice(result, func(i, j int) bool {
		return result[i].Order < result[j].Order
	})

	return result
}

func calculateDepth(node *service.MenuTreeResponse, depth int) {
	node.Depth = depth
	for _, child := range node.Children {
		calculateDepth(child, depth+1)
	}
}

func (s *menuServiceImpl) MoveMenu(ctx context.Context, id string, input service.MenuMoveInput) (*entities.Menu, error) {
	menu, err := s.menuRepo.GetByID(ctx, id)
	if err != nil {
		return nil, err
	}

	if input.ParentID != nil && id == *input.ParentID {
		return nil, errors.New("cannot move menu to itself")
	}

	if input.ParentID != nil {
		isChildOf, err := s.isDescendant(ctx, *input.ParentID, id)
		if err != nil {
			return nil, err
		}
		if isChildOf {
			return nil, errors.New("cannot move menu to its own descendant")
		}
	}

	newDepth := 0
	if input.ParentID != nil {
		parent, err := s.menuRepo.GetByID(ctx, *input.ParentID)
		if err != nil {
			return nil, err
		}
		newDepth = parent.Depth + 1
	}

	return s.UpdateMenu(ctx, id, service.UpdateMenuInput{
		Name:     menu.Name,
		ParentID: input.ParentID,
		Depth:    newDepth,
		Order:    input.Order,
	})
}

func (s *menuServiceImpl) isDescendant(ctx context.Context, potentialDescendant, ancestorID string) (bool, error) {
	menus, err := s.menuRepo.GetAll(ctx)
	if err != nil {
		return false, err
	}

	parentMap := make(map[string]string)
	for _, m := range menus {
		if m.ParentID != nil {
			parentMap[m.ID.String()] = m.ParentID.String()
		}
	}

	current := potentialDescendant
	visited := make(map[string]bool)
	for {
		if visited[current] {
			return false, nil
		}
		visited[current] = true

		parent, exists := parentMap[current]
		if !exists {
			return false, nil
		}
		if parent == ancestorID {
			return true, nil
		}
		current = parent
	}
}
