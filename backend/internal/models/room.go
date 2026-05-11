package models

import "time"

type Room struct {
	ID         string    `gorm:"primaryKey;type:varchar(20)" json:"id"`
	Name       string    `gorm:"not null;type:varchar(100)" json:"name"`
	Address    string    `gorm:"not null;type:varchar(100)" json:"address"`
	Type       string    `gorm:"not null;type:varchar(20)" json:"type"`
	TotalSeats int       `gorm:"default:0" json:"total_seats"`
	Status     string    `gorm:"not null;default:'available'" json:"status"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}

type RoomIssue struct {
	ID         uint       `gorm:"primaryKey" json:"id"`
	RoomID     string     `gorm:"not null;index" json:"room_id"`
	ReporterID string     `gorm:"not null;index" json:"reporter_id"`
	Content    string     `gorm:"type:text;not null" json:"content"`
	Status     string     `gorm:"not null;default:'waiting'" json:"status"`
	SolvedAt   *time.Time `json:"solved_at"`
	CreatedAt  time.Time  `json:"created_at"`
	UpdatedAt  time.Time  `json:"updated_at"`

	Room     Room `gorm:"foreignKey:RoomID" json:"room,omitempty"`
	Reporter User `gorm:"foreignKey:ReporterID;references:AccountID" json:"reporter,omitempty"`
}
