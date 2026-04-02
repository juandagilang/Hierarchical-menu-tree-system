package repository

import (
	"backend/internal/domain/entities"
	"backend/internal/domain/repository"
	"context"

	"gorm.io/gorm"
)

type menuRepositoryImpl struct {
	db *gorm.DB
}

func NewMenuRepository(db *gorm.DB) repository.MenuRepository {
	return &menuRepositoryImpl{db: db}
}

func (r *menuRepositoryImpl) Create(ctx context.Context, menu *entities.Menu) error {
	return r.db.WithContext(ctx).Create(menu).Error
}

func (r *menuRepositoryImpl) GetByID(ctx context.Context, id string) (*entities.Menu, error) {
	var menu entities.Menu
	if err := r.db.WithContext(ctx).Where("id = ?", id).First(&menu).Error; err != nil {
		return nil, err
	}
	return &menu, nil
}

func (r *menuRepositoryImpl) GetAll(ctx context.Context) ([]entities.Menu, error) {
	var menus []entities.Menu
	if err := r.db.WithContext(ctx).Find(&menus).Error; err != nil {
		return nil, err
	}
	return menus, nil
}

func (r *menuRepositoryImpl) Update(ctx context.Context, menu *entities.Menu) error {
	return r.db.WithContext(ctx).Save(menu).Error
}

func (r *menuRepositoryImpl) Delete(ctx context.Context, id string) error {
	return r.db.WithContext(ctx).Where("id = ?", id).Delete(&entities.Menu{}).Error
}

func (r *menuRepositoryImpl) GetAllWithTree(ctx context.Context) ([]entities.Menu, error) {
	var menus []entities.Menu
	if err := r.db.WithContext(ctx).Find(&menus).Error; err != nil {
		return nil, err
	}
	return menus, nil
}
