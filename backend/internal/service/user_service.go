package service

import (
	"backend/internal/models"
	"backend/internal/repository"
	"backend/pkg/utils"
	"errors"
	"fmt"
)

type UserService struct {
	repo *repository.UserRepository
}

func NewUserService(repo *repository.UserRepository) *UserService {
	return &UserService{repo: repo}
}

func (s *UserService) Login(accountID, password string) (*models.User, error) {
	user, err := s.repo.FindByAccountID(accountID)
	if err != nil {
		return nil, errors.New("account does not exist")
	}
	if !utils.CheckPasswordHash(password, user.Password) {
		return nil, errors.New("incorrect password")
	}
	if user.Status == "lock" {
		return nil, errors.New("account is locked")
	}
	return user, nil
}

func (s *UserService) AddNewMember(name, role, email, faculty string) (*models.User, error) {
	count, _ := s.repo.CountByRole(role)

	var newIDStr string
	if role == "staff" {
		newIDStr = fmt.Sprintf("%d", 251000+count)
	} else if role == "admin" {
		newIDStr = fmt.Sprintf("%d", 250000+count)
	} else {
		return nil, errors.New("invalid role")
	}

	hashedPassword, _ := utils.HashPassword("12345678")

	newUser := &models.User{
		AccountID: newIDStr,
		Password:  hashedPassword,
		Role:      role,
		Name:      name,
		Email:     email,
		Faculty:   faculty,
		Avatar:    "/SE_Ass_Code/Images/a1.png",
		Status:    "active",
	}

	err := s.repo.Create(newUser)
	return newUser, err
}

func (s *UserService) ChangeStatus(executorRole, targetAccountID, newStatus string) error {
	user, err := s.repo.FindByAccountID(targetAccountID)
	if err != nil {
		return errors.New("user not found")
	}

	if user.Role == "admin" {
		return errors.New("cannot change the status of an Administrator")
	}

	validStatuses := map[string]bool{
		"active":  true,
		"warning": true,
		"lock":    true,
		"other":   true,
	}
	if !validStatuses[newStatus] {
		return errors.New("invalid status update")
	}

	user.Status = newStatus
	return s.repo.Update(user)
}
