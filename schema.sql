-- ============================================================
--  Base de datos: base_usuarios_claude
-- ============================================================

CREATE DATABASE IF NOT EXISTS base_usuarios_claude
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE base_usuarios_claude;

CREATE TABLE IF NOT EXISTS usuarios (
  id          INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(100)     NOT NULL,
  apellido    VARCHAR(100)     NOT NULL,
  email       VARCHAR(150)     NOT NULL,
  telefono    VARCHAR(20)          NULL,
  estado      ENUM('activo','inactivo') NOT NULL DEFAULT 'activo',
  created_at  DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP
                               ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE  KEY uq_email (email)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- Datos de ejemplo
INSERT INTO usuarios (nombre, apellido, email, telefono, estado) VALUES
  ('Ana',    'García',    'ana.garcia@example.com',    '7001-0001', 'activo'),
  ('Carlos', 'Martínez',  'carlos.martinez@example.com','7002-0002', 'activo'),
  ('Lucía',  'Hernández', 'lucia.hernandez@example.com','7003-0003', 'inactivo');
