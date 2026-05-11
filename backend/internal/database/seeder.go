package database

import (
	"backend/internal/models"
	"backend/pkg/logger"
	"backend/pkg/utils"
	"os"

	"go.uber.org/zap"
)

func SeedData() {
	var count int64
	DB.Model(&models.User{}).Count(&count)

	if count == 0 {
		pass := os.Getenv("ACC_ADMIN_PASSWORD")
		hashedPassword, _ := utils.HashPassword(pass)

		admin := models.User{
			AccountID: "250000",
			Password:  hashedPassword,
			Role:      "admin",
			Name:      "Vu Thích",
			Email:     "thich.vu@hcmut.edu.vn",
			Status:    "active",
			Faculty:   "Trung tâm Dữ liệu và Công nghệ thông tin",
		}

		if err := DB.Create(&admin).Error; err != nil {
			logger.Log.Error("Failed to create admin user", zap.Error(err))
		} else {
			logger.Log.Info("Successfully created first admin user!")
		}
	}
}
