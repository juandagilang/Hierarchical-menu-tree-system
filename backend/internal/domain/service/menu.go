package service

import (
	"backend/internal/domain/entities"
	"context"
)

type CreateMenuInput struct {
	Name     string  `json:"name" binding:"required"`
	ParentID *string `json:"parent_id,omitempty"`
	Depth    int     `json:"depth"`
	Order    int     `json:"order"`
}

type UpdateMenuInput struct {
	Name     string  `json:"name" binding:"required"`
	ParentID *string `json:"parent_id,omitempty"`
	Depth    int     `json:"depth"`
	Order    int     `json:"order"`
}

type MenuTreeResponse struct {
	ID       string              `json:"id"`
	Name     string              `json:"name"`
	Depth    int                 `json:"depth"`
	Order    int                 `json:"order"`
	Children []*MenuTreeResponse `json:"children"`
}

type MenuMoveInput struct {
	ParentID *string `json:"parent_id,omitempty"`
	Order    int     `json:"order"`
}

type MenuService interface {
	CreateMenu(ctx context.Context, input CreateMenuInput) (*entities.Menu, error)
	GetMenuByID(ctx context.Context, id string) (*entities.Menu, error)
	GetAllMenus(ctx context.Context) ([]MenuTreeResponse, error)
	UpdateMenu(ctx context.Context, id string, input UpdateMenuInput) (*entities.Menu, error)
	DeleteMenu(ctx context.Context, id string) error
	MoveMenu(ctx context.Context, id string, input MenuMoveInput) (*entities.Menu, error)
}
