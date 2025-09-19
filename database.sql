-- Crear base de datos
CREATE DATABASE IF NOT EXISTS cochera2025;
USE cochera2025;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuario (
    id VARCHAR(255) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Tabla de tipos de vehículos
CREATE TABLE IF NOT EXISTS tipovehiculo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL
);

-- Tabla de registro de vehículos
CREATE TABLE IF NOT EXISTS registro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    placa VARCHAR(20) UNIQUE NOT NULL
);

-- Tabla de ingresos
CREATE TABLE IF NOT EXISTS ingreso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    horaingreso TIME NOT NULL,
    fechaingreso DATE NOT NULL,
    idregistro INT,
    idtipo INT,
    idlogin VARCHAR(255),
    FOREIGN KEY (idregistro) REFERENCES registro(id),
    FOREIGN KEY (idtipo) REFERENCES tipovehiculo(id),
    FOREIGN KEY (idlogin) REFERENCES usuario(id)
);

-- Tabla de salidas
CREATE TABLE IF NOT EXISTS salida (
    id INT AUTO_INCREMENT PRIMARY KEY,
    horasalida TIME NOT NULL,
    fechasalida DATE NOT NULL,
    idingreso INT,
    idlogin VARCHAR(255),
    FOREIGN KEY (idingreso) REFERENCES ingreso(id),
    FOREIGN KEY (idlogin) REFERENCES usuario(id)
);

-- Insertar tipos de vehículos básicos si la tabla está vacía
INSERT IGNORE INTO tipovehiculo (tipo) VALUES 
('Auto'),
('Moto'),
('Camioneta'),
('Bicicleta');