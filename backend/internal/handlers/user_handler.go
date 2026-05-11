package handlers

import (
	"backend/internal/service"
	"backend/pkg/response"
	"backend/pkg/utils"
	"net/http"

	"github.com/gin-gonic/gin"
)

type UserHandler struct {
	userService *service.UserService
}

func NewUserHandler(s *service.UserService) *UserHandler {
	return &UserHandler{userService: s}
}

// [POST] /api/v1/auth/login
func (h *UserHandler) Login(c *gin.Context) {
	var req struct {
		AccountID string `json:"account_id" binding:"required"`
		Password  string `json:"password" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid request data")
		return
	}

	user, err := h.userService.Login(req.AccountID, req.Password)
	if err != nil {
		response.Error(c, http.StatusUnauthorized, err.Error())
		return
	}

	token, err := utils.GenerateToken(user.AccountID, user.Role)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "Failed to generate token")
		return
	}

	response.Success(c, http.StatusOK, "Login successful", gin.H{
		"token": token,
		"user":  user,
	})
}

// [POST] /api/v1/admin/staffs
func (h *UserHandler) AddStaff(c *gin.Context) {
	var req struct {
		Name    string `json:"name" binding:"required"`
		Role    string `json:"role" binding:"required,oneof=staff admin"`
		Email   string `json:"email" binding:"required,email"`
		Faculty string `json:"faculty"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "Missing required fields")
		return
	}

	newUser, err := h.userService.AddNewMember(req.Name, req.Role, req.Email, req.Faculty)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "Failed to create new user: "+err.Error())
		return
	}

	response.Success(c, http.StatusCreated, "New staff created successfully", newUser)
}

// [PATCH] /api/v1/admin/users/:id/status
func (h *UserHandler) ChangeStatus(c *gin.Context) {
	targetID := c.Param("id")
	var req struct {
		Status string `json:"status" binding:"required,oneof=active warning lock other"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "Invalid request data")
		return
	}

	executorRole, _ := c.Get("role")

	err := h.userService.ChangeStatus(executorRole.(string), targetID, req.Status)
	if err != nil {
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}

	response.Success(c, http.StatusOK, "Status updated successfully", nil)
}
