-- SQL script for MySQL to create database and users table
CREATE DATABASE IF NOT EXISTS assignment_db;
USE assignment_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email) VALUES ('Alice Example','alice@example.com'), ('Bob Example','bob@example.com');
