-- Création de la base de données
DROP DATABASE IF EXISTS skillswap;
CREATE DATABASE skillswap;
USE skillswap;

-- Table users
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  bio TEXT,
  location VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table skills
CREATE TABLE skills (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  skill_name VARCHAR(100) NOT NULL,
  type ENUM('teach', 'learn') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_skill (user_id, skill_name, type)
);

-- Table connections
CREATE TABLE connections (
  id INT PRIMARY KEY AUTO_INCREMENT,
  from_user_id INT NOT NULL,
  to_user_id INT NOT NULL,
  skill_offered VARCHAR(100),
  skill_requested VARCHAR(100),
  message TEXT,
  status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (from_user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (to_user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_connection (from_user_id, to_user_id)
);

-- Données de test
INSERT INTO users (name, email, password, bio, location) VALUES
('Ahmed Benali', 'ahmed@test.com', '$2a$10$EpRnTzVlqHNP0.fUbXUwSOyuiXeZEuDpXqXqXqXqXqXqXqXqXqXq', 'Développeur Node.js', 'Casablanca'),
('Sara Laaroussi', 'sara@test.com', '$2a$10$EpRnTzVlqHNP0.fUbXUwSOyuiXeZEuDpXqXqXqXqXqXqXqXqXqXq', 'Designer UX/UI', 'Rabat');

INSERT INTO skills (user_id, skill_name, type) VALUES
(1, 'node.js', 'teach'),
(1, 'anglais', 'learn'),
(2, 'ui design', 'teach'),
(2, 'francais', 'learn');