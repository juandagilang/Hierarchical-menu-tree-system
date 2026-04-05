package database

import (
	"backend/internal/domain/entities"

	"gorm.io/gorm"
)

func Migrate(db *gorm.DB) error {
	if err := db.AutoMigrate(&entities.Menu{}); err != nil {
		return err
	}

	if db.Dialector.Name() == "postgres" {
		if err := fixCascadeConstraint(db); err != nil {
			return err
		}
	}

	return nil
}

func fixCascadeConstraint(db *gorm.DB) error {
	dropConstraintSQL := `
		DO $$
		BEGIN
			ALTER TABLE menus DROP CONSTRAINT IF EXISTS menus_parent_id_fkey;
			ALTER TABLE menus DROP CONSTRAINT IF EXISTS menus_parent_id_fk;
			ALTER TABLE menus DROP CONSTRAINT IF EXISTS fk_menus_parent;
			ALTER TABLE menus DROP CONSTRAINT IF EXISTS menus_parent_id_cascade;
		EXCEPTION WHEN OTHERS THEN
			NULL;
		END $$;
	`

	addConstraintSQL := `
		ALTER TABLE menus 
		ADD CONSTRAINT menus_parent_id_cascade 
		FOREIGN KEY (parent_id) REFERENCES menus(id) ON DELETE CASCADE
	`

	if err := db.Exec(dropConstraintSQL).Error; err != nil {
		return err
	}

	if err := db.Exec(addConstraintSQL).Error; err != nil {
		return err
	}

	return nil
}
