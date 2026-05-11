package models

import "time"

type Booking struct {
	ID         uint      `gorm:"primaryKey" json:"id"`
	UserID     string    `gorm:"not null;index" json:"user_id"`
	RoomID     string    `gorm:"not null;index" json:"room_id"`
	SeatNumber *int      `json:"seat_number"`
	StartTime  time.Time `gorm:"not null" json:"start_time"`
	EndTime    time.Time `gorm:"not null" json:"end_time"`
	Status     string    `gorm:"not null;default:'waiting'" json:"status"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`

	Reports []BookingReport `gorm:"foreignKey:BookingID" json:"reports,omitempty"`
	User    User            `gorm:"foreignKey:UserID;references:AccountID" json:"user,omitempty"`
	Room    Room            `gorm:"foreignKey:RoomID" json:"room,omitempty"`
}

type BookingReport struct {
	ID        uint       `gorm:"primaryKey" json:"id"`
	BookingID uint       `gorm:"not null;index" json:"booking_id"`
	Content   string     `gorm:"type:text;not null" json:"content"`
	Status    string     `gorm:"not null;default:'waiting'" json:"status"`
	SolverID  *string    `json:"solver_id"`
	SolvedAt  *time.Time `json:"solved_at"`
	CreatedAt time.Time  `json:"created_at"`
	UpdatedAt time.Time  `json:"updated_at"`
}
