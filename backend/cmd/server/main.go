package main

import (
	"fmt"
	"log"
	"os"

	"backend/internal/database"
	"backend/internal/routes"
	"backend/pkg/logger"

	"github.com/joho/godotenv"
	"go.uber.org/zap"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("Error loading .env file, using system environment variables")
	}

	logger.InitLogger()
	defer logger.Log.Sync() 

	logger.Log.Info("Smart Study Space (S3-MRS v2)...")

	// Database connection
	database.ConnectDB()

	// Router setup
	r := routes.SetupRouter()

	// Port configuration
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	// Running the server
	logger.Log.Info("Server is running on ", zap.String("port", port))
	
	if err := r.Run(fmt.Sprintf(":%s", port)); err != nil {
		logger.Log.Fatal("Critical error while running server", zap.Error(err))
	}
}