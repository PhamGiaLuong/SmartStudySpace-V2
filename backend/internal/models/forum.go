package models

import "time"

type ForumPost struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Title     string    `gorm:"not null;type:varchar(255)" json:"title"`
	Topic     string    `gorm:"not null;type:varchar(100)" json:"topic"`
	AuthorID  string    `gorm:"not null;index" json:"author_id"`
	Content   string    `gorm:"type:text;not null" json:"content"`
	Status    string    `gorm:"not null;default:'Đang mở'" json:"status"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	Replies []ForumReply `gorm:"foreignKey:PostID;constraint:OnDelete:CASCADE;" json:"replies,omitempty"`
	Author  User         `gorm:"foreignKey:AuthorID;references:AccountID" json:"author,omitempty"`
}

type ForumReply struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	PostID    uint      `gorm:"not null;index" json:"post_id"`
	AuthorID  string    `gorm:"not null;index" json:"author_id"`
	Content   string    `gorm:"type:text;not null" json:"content"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	Author User `gorm:"foreignKey:AuthorID;references:AccountID" json:"author,omitempty"`
}
