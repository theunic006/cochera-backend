-- Script de datos iniciales para Sistema de Cochera Modernizado
-- Ejecutar después de aplicar las migraciones

-- =====================================================
-- 1. TIPOS DE VEHÍCULOS CON PRECIOS
-- =====================================================
INSERT INTO tipovehiculo (tipo, valor, descripcion, activo) VALUES
('Auto', 5.00, 'Vehículo particular estándar', true),
('Moto', 2.50, 'Motocicleta o scooter', true),
('Camioneta', 7.50, 'Camioneta pickup o SUV', true),
('Furgón', 10.00, 'Furgón o van comercial', true),
('Bicicleta', 1.00, 'Bicicleta convencional o eléctrica', true),
('Taxi', 6.00, 'Taxi o vehículo de servicio público', true);

-- =====================================================
-- 2. CONFIGURACIÓN DE TOLERANCIA
-- =====================================================
INSERT INTO tolerancia (nombre, minutos_gracia, descripcion, activo) VALUES
('Tolerancia Estándar', 5, 'Tolerancia de 5 minutos sin cobro adicional', true),
('Tolerancia Premium', 10, 'Tolerancia de 10 minutos para clientes premium', true),
('Tolerancia Mínima', 3, 'Tolerancia mínima de 3 minutos', false);

-- =====================================================
-- 3. USUARIOS DEL SISTEMA
-- =====================================================
-- Contraseñas hasheadas con bcrypt (password: admin123, operador123, supervisor123)
INSERT INTO usuario (id, nombre, apellido, email, password, rol, estado) VALUES
('00000000-0000-0000-0000-000000000001', 'Administrador', 'Sistema', 'admin@cochera.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.Bg70jjObY5gYBPKJ7FjO6M7mMvP8Ke', 'ADMINISTRADOR', 'ACTIVO'),
('00000000-0000-0000-0000-000000000002', 'Carlos', 'Operador', 'operador@cochera.com', '$2a$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'OPERADOR', 'ACTIVO'),
('00000000-0000-0000-0000-000000000003', 'María', 'Supervisor', 'supervisor@cochera.com', '$2a$10$yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy', 'SUPERVISOR', 'ACTIVO'),
('00000000-0000-0000-0000-000000000004', 'Juan', 'Portero', 'portero@cochera.com', '$2a$10$zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz', 'OPERADOR', 'ACTIVO');

-- =====================================================
-- 4. REGISTROS DE LOGIN
-- =====================================================
INSERT INTO login (idlogin, "user", password, categoria, ip_address) VALUES
('00000000-0000-0000-0000-000000000001', 'admin', 'admin123', 'ADMINISTRADOR', '127.0.0.1'),
('00000000-0000-0000-0000-000000000002', 'operador', 'operador123', 'OPERADOR', '127.0.0.1'),
('00000000-0000-0000-0000-000000000003', 'supervisor', 'supervisor123', 'SUPERVISOR', '127.0.0.1');

-- =====================================================
-- 5. REGISTROS DE VEHÍCULOS DE EJEMPLO
-- =====================================================
INSERT INTO registro (placa, marca, modelo, color, estado) VALUES
('ABC123', 'Toyota', 'Corolla', 'Blanco', 'ACTIVO'),
('XYZ789', 'Honda', 'CBR600', 'Rojo', 'ACTIVO'),
('DEF456', 'Ford', 'Ranger', 'Azul', 'ACTIVO'),
('GHI789', 'Nissan', 'Sentra', 'Negro', 'ACTIVO'),
('JKL012', 'Yamaha', 'MT-07', 'Verde', 'ACTIVO'),
('MNO345', 'Chevrolet', 'Suburban', 'Gris', 'ACTIVO');

-- =====================================================
-- 6. ALGUNOS INGRESOS DE EJEMPLO
-- =====================================================
INSERT INTO ingreso (hora_ingreso, fecha_ingreso, id_registro, id_tipo, id_login, observaciones, estado) VALUES
('08:30:00', CURRENT_DATE, 1, 1, '00000000-0000-0000-0000-000000000002', 'Ingreso normal', 'ACTIVO'),
('09:15:00', CURRENT_DATE, 2, 2, '00000000-0000-0000-0000-000000000002', 'Moto en buen estado', 'ACTIVO'),
('10:00:00', CURRENT_DATE, 3, 3, '00000000-0000-0000-0000-000000000003', 'Camioneta pickup', 'ACTIVO'),
('11:30:00', CURRENT_DATE - INTERVAL '1 day', 4, 1, '00000000-0000-0000-0000-000000000002', 'Cliente frecuente', 'ACTIVO'),
('14:45:00', CURRENT_DATE - INTERVAL '1 day', 5, 2, '00000000-0000-0000-0000-000000000003', 'Moto deportiva', 'ACTIVO');

-- =====================================================
-- 7. ALGUNAS SALIDAS DE EJEMPLO
-- =====================================================
INSERT INTO salida (hora_salida, fecha_salida, id_ingreso, id_login, monto, estado_pago, observaciones) VALUES
('12:30:00', CURRENT_DATE - INTERVAL '1 day', 4, '00000000-0000-0000-0000-000000000003', 20.00, 'PAGADO', 'Pago en efectivo'),
('16:20:00', CURRENT_DATE - INTERVAL '1 day', 5, '00000000-0000-0000-0000-000000000002', 7.50, 'PAGADO', 'Pago con tarjeta');

-- =====================================================
-- 8. OBSERVACIONES DE EJEMPLO
-- =====================================================
INSERT INTO observacion (titulo, descripcion, id_ingreso, id_usuario, tipo) VALUES
('Vehículo bien estacionado', 'El vehículo se estacionó correctamente en el espacio asignado', 1, '00000000-0000-0000-0000-000000000002', 'POSITIVA'),
('Revisión de seguridad', 'Se realizó revisión rutinaria del vehículo al ingreso', 2, '00000000-0000-0000-0000-000000000003', 'INFORMATIVA'),
('Problema menor', 'Pequeña abolladura en la puerta lateral', 3, '00000000-0000-0000-0000-000000000002', 'ADVERTENCIA');

-- =====================================================
-- VERIFICACIÓN DE DATOS INSERTADOS
-- =====================================================
SELECT 'Tipos de vehículos insertados:' as info, COUNT(*) as total FROM tipovehiculo;
SELECT 'Usuarios creados:' as info, COUNT(*) as total FROM usuario;
SELECT 'Registros de vehículos:' as info, COUNT(*) as total FROM registro;
SELECT 'Ingresos registrados:' as info, COUNT(*) as total FROM ingreso;
SELECT 'Salidas registradas:' as info, COUNT(*) as total FROM salida;
SELECT 'Observaciones creadas:' as info, COUNT(*) as total FROM observacion;