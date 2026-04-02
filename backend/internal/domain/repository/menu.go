package repository

import (
	"backend/internal/domain/entities"
	"context"
)

type MenuRepository interface {
	Create(ctx context.Context, menu *entities.Menu) error
	GetByID(ctx context.Context, id string) (*entities.Menu, error)
	GetAll(ctx context.Context) ([]entities.Menu, error)
	Update(ctx context.Context, menu *entities.Menu) error
	Delete(ctx context.Context, id string) error
	GetAllWithTree(ctx context.Context) ([]entities.Menu, error)
}
