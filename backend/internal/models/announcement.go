package models

import "time"

type Announcement struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Title     string    `gorm:"not null;type:varchar(255)" json:"title"`
	Type      string    `gorm:"not null;type:varchar(100)" json:"type"`
	AuthorID  string    `gorm:"not null;index" json:"author_id"`
	EditorID  *string   `json:"editor_id"`
	Content   string    `gorm:"type:text;not null" json:"content"`
	IsPinned  bool      `gorm:"not null;default:false" json:"is_pinned"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	Author User `gorm:"foreignKey:AuthorID;references:AccountID" json:"author,omitempty"`
}
