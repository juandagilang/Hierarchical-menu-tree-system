package entities

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Menu struct {
	ID       uuid.UUID  `gorm:"type:uuid;primaryKey" json:"id"`
	Name     string     `gorm:"type:varchar(255);not null" json:"name"`
	ParentID *uuid.UUID `gorm:"type:uuid;index" json:"parent_id,omitempty"`
	Parent   *Menu      `gorm:"foreignKey:ParentID;constraint:OnDelete:CASCADE" json:"-"`
	Children []Menu     `gorm:"foreignKey:ParentID" json:"children,omitempty"`
	Depth    int        `gorm:"default:0" json:"depth"`
	Order    int        `gorm:"default:0" json:"order"`
}

func (m *Menu) BeforeCreate(tx *gorm.DB) error {
	if m.ID == uuid.Nil {
		m.ID = uuid.New()
	}
	return nil
}

func ParseUUID(s string) (uuid.UUID, error) {
	return uuid.Parse(s)
}
