package repository

import (
	"backend/internal/domain/entities"
	"backend/internal/domain/repository"
	"context"

	"github.com/google/uuid"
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
	menuUUID, err := uuid.Parse(id)
	if err != nil {
		return err
	}

	return r.db.WithContext(ctx).Transaction(func(tx *gorm.DB) error {
		if err := r.deleteMenuAndChildren(tx, menuUUID); err != nil {
			return err
		}
		return nil
	})
}

func (r *menuRepositoryImpl) deleteMenuAndChildren(tx *gorm.DB, menuID uuid.UUID) error {
	for {
		var children []entities.Menu
		if err := tx.Where("parent_id = ?", menuID).Find(&children).Error; err != nil {
			return err
		}

		if len(children) == 0 {
			break
		}

		for _, child := range children {
			if err := r.deleteMenuAndChildren(tx, child.ID); err != nil {
				return err
			}
		}
	}

	result := tx.Delete(&entities.Menu{}, menuID)
	if result.Error != nil {
		return result.Error
	}

	return nil
}

func (r *menuRepositoryImpl) GetAllWithTree(ctx context.Context) ([]entities.Menu, error) {
	var menus []entities.Menu
	if err := r.db.WithContext(ctx).Find(&menus).Error; err != nil {
		return nil, err
	}
	return menus, nil
}
