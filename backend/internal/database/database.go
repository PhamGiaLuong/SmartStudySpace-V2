package database

import (
	"backend/internal/models"
	"backend/pkg/logger"
	"os"

	"go.uber.org/zap"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {
	dsn := os.Getenv("DB_URL")
	if dsn == "" {
		logger.Log.Fatal("Database URL is not set in environment variables")
	}

	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{
		// Tự động sử dụng Logger của Zap cho GORM nếu cần (tùy chọn)
	})

	if err != nil {
		logger.Log.Fatal("Failed to connect to database", zap.Error(err))
	}

	logger.Log.Info("Successfully connected to Supabase PostgreSQL!")

	err = DB.AutoMigrate(
		&models.User{},
		&models.Room{},
		&models.RoomIssue{},
		&models.Booking{},
		&models.BookingReport{},
		&models.ForumPost{},
		&models.ForumReply{},
		&models.Announcement{},
	)
	if err != nil {
		logger.Log.Error("Auto Migration failed", zap.Error(err))
	} else {
		logger.Log.Info("Successfully synchronized database tables")
	}

	SeedData()
}
