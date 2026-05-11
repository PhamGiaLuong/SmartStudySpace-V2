package routes

import (
	"backend/internal/handlers"
	"backend/internal/middlewares"
	"backend/internal/repository"
	"backend/internal/service"
	"backend/pkg/response"
	"net/http"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func SetupRouter() *gin.Engine {
	r := gin.New()

	userRepo := repository.NewUserRepository()
	userService := service.NewUserService(userRepo)
	userHandler := handlers.NewUserHandler(userService)

	// Global Middlewares
	r.Use(middlewares.GinLogger())
	r.Use(middlewares.ErrorHandler())

	// CORS Middleware
	corsConfig := cors.DefaultConfig()
	corsConfig.AllowAllOrigins = true // TO BE CHANGED
	corsConfig.AllowHeaders = []string{"Origin", "Content-Length", "Content-Type", "Authorization"}
	r.Use(cors.New(corsConfig))

	// API Ping
	r.GET("/ping", func(c *gin.Context) {
		response.Success(c, http.StatusOK, "Pong!", nil)
	})

	// Public APIs
	v1 := r.Group("/api/v1")
	{
		v1.POST("/auth/login", userHandler.Login)
	}

	// User APIs
	user := r.Group("/api/v1")
	user.Use(middlewares.JWTAuth())
	{
		// user.POST("/bookings", bookingHandler.CreateBooking)
	}

	// Admin APIs
	admin := r.Group("/api/v1/admin")
	admin.Use(middlewares.JWTAuth(), middlewares.RequireRole("admin"))
	{
		admin.POST("/staffs", userHandler.AddStaff)
		admin.PATCH("/users/:id/status", userHandler.ChangeStatus)
	}

	return r
}
