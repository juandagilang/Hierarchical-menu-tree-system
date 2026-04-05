package database

import (
	"backend/internal/domain/entities"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

func SeedMenus(db *gorm.DB) error {
	var count int64
	db.Model(&entities.Menu{}).Count(&count)
	if count > 0 {
		return nil
	}

	root1 := entities.Menu{
		ID:    uuid.New(),
		Name:  "Dashboard",
		Depth: 0,
		Order: 1,
	}
	root2 := entities.Menu{
		ID:    uuid.New(),
		Name:  "Settings",
		Depth: 0,
		Order: 2,
	}
	root3 := entities.Menu{
		ID:    uuid.New(),
		Name:  "Users",
		Depth: 0,
		Order: 3,
	}

	if err := db.Create(&[]entities.Menu{root1, root2, root3}).Error; err != nil {
		return err
	}

	child1_1 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Analytics",
		ParentID: &root1.ID,
		Depth:    1,
		Order:    1,
	}
	child1_2 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Reports",
		ParentID: &root1.ID,
		Depth:    1,
		Order:    2,
	}

	child2_1 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Security",
		ParentID: &root2.ID,
		Depth:    1,
		Order:    1,
	}
	child2_2 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Preferences",
		ParentID: &root2.ID,
		Depth:    1,
		Order:    2,
	}
	child2_3 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Notifications",
		ParentID: &root2.ID,
		Depth:    1,
		Order:    3,
	}

	child3_1 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Profile",
		ParentID: &root3.ID,
		Depth:    1,
		Order:    1,
	}
	child3_2 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Roles",
		ParentID: &root3.ID,
		Depth:    1,
		Order:    2,
	}

	if err := db.Create(&[]entities.Menu{child1_1, child1_2, child2_1, child2_2, child2_3, child3_1, child3_2}).Error; err != nil {
		return err
	}

	grandchild1_1 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Traffic",
		ParentID: &child1_1.ID,
		Depth:    2,
		Order:    1,
	}
	grandchild1_2 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Conversions",
		ParentID: &child1_1.ID,
		Depth:    2,
		Order:    2,
	}

	grandchild2_1 := entities.Menu{
		ID:       uuid.New(),
		Name:     "Permissions",
		ParentID: &child2_1.ID,
		Depth:    2,
		Order:    1,
	}

	if err := db.Create(&[]entities.Menu{grandchild1_1, grandchild1_2, grandchild2_1}).Error; err != nil {
		return err
	}

	return nil
}
