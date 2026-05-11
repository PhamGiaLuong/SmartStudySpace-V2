package repository

import (
	"backend/internal/database"
	"backend/internal/models"
)

type UserRepository struct{}

func NewUserRepository() *UserRepository { return &UserRepository{} }

func (r *UserRepository) FindByAccountID(accountID string) (*models.User, error) {
	var user models.User
	err := database.DB.Where("account_id = ?", accountID).First(&user).Error
	return &user, err
}

func (r *UserRepository) FindStaffs() ([]models.User, error) {
	var staffs []models.User
	err := database.DB.Where("role IN ?", []string{"staff", "admin"}).Find(&staffs).Error
	return staffs, err
}

func (r *UserRepository) CountByRole(role string) (int64, error) {
	var count int64
	err := database.DB.Model(&models.User{}).Where("role = ?", role).Count(&count).Error
	return count, err
}

func (r *UserRepository) Create(user *models.User) error {
	return database.DB.Create(user).Error
}

func (r *UserRepository) Update(user *models.User) error {
	return database.DB.Save(user).Error
}
