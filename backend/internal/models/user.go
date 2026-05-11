package models

import (
	"time"

	"gorm.io/gorm"
)

type User struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	AccountID string         `gorm:"column:account_id;uniqueIndex;not null;size:20" json:"account_id"`
	Password  string         `gorm:"not null" json:"-"`
	Role      string         `gorm:"not null;type:varchar(20);default:'student'" json:"role"`
	Name      string         `gorm:"not null;type:varchar(100)" json:"name"`
	Email     string         `gorm:"uniqueIndex;not null;type:varchar(100)" json:"email"`
	Avatar    string         `gorm:"column:image;type:text" json:"image"`
	Faculty   string         `gorm:"type:varchar(150)" json:"faculty"`
	Status    string         `gorm:"type:varchar(50);default:'Đang hoạt động'" json:"status"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}
