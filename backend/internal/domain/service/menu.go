package service

import (
	"backend/internal/domain/entities"
	"context"
)

type CreateMenuInput struct {
	Name     string  `json:"name" binding:"required" example:"Main Menu"`
	ParentID *string `json:"parent_id,omitempty" example:"550e8400-e29b-41d4-a716-446655440000"`
	Depth    int     `json:"depth" example:"0"`
	Order    int     `json:"order" example:"1"`
}

type UpdateMenuInput struct {
	Name     string  `json:"name" binding:"required" example:"Updated Menu"`
	ParentID *string `json:"parent_id,omitempty" example:"550e8400-e29b-41d4-a716-446655440000"`
	Depth    int     `json:"depth" example:"1"`
	Order    int     `json:"order" example:"2"`
}

type MenuTreeResponse struct {
	ID       string              `json:"id" example:"550e8400-e29b-41d4-a716-446655440000"`
	Name     string              `json:"name" example:"Main Menu"`
	Depth    int                 `json:"depth" example:"0"`
	Order    int                 `json:"order" example:"1"`
	Children []*MenuTreeResponse `json:"children"`
}

type MenuMoveInput struct {
	ParentID *string `json:"parent_id,omitempty" example:"550e8400-e29b-41d4-a716-446655440000"`
	Order    int     `json:"order" example:"3"`
}

type MenuService interface {
	CreateMenu(ctx context.Context, input CreateMenuInput) (*entities.Menu, error)
	GetMenuByID(ctx context.Context, id string) (*entities.Menu, error)
	GetAllMenus(ctx context.Context) ([]MenuTreeResponse, error)
	UpdateMenu(ctx context.Context, id string, input UpdateMenuInput) (*entities.Menu, error)
	DeleteMenu(ctx context.Context, id string) error
	MoveMenu(ctx context.Context, id string, input MenuMoveInput) (*entities.Menu, error)
}
