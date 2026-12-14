USE snackshop_db;
-- Agregamos clientes para probar el listado, las búsquedas y la edición desde Swagger.
-- Si un correo ya existe (por ejemplo, porque lo cargaste en phpMyAdmin), lo dejamos tal cual.
-- No se eliminan registros ni se modifican los ID existentes.

INSERT INTO clientes (nombre, email) SELECT 'Matías González', 'matias.gonzalez@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'matias.gonzalez@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Valentina Rojas', 'valentina.rojas@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'valentina.rojas@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Sebastián Muñoz', 'sebastian.munoz@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'sebastian.munoz@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Camila Fernández', 'camila.fernandez@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'camila.fernandez@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Joaquín Herrera', 'joaquin.herrera@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'joaquin.herrera@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Antonia Silva', 'antonia.silva@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'antonia.silva@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Benjamín Torres', 'benjamin.torres@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'benjamin.torres@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Catalina Morales', 'catalina.morales@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'catalina.morales@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Vicente Castro', 'vicente.castro@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'vicente.castro@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Isidora Vargas', 'isidora.vargas@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'isidora.vargas@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Tomás Fuentes', 'tomas.fuentes@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'tomas.fuentes@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Fernanda Soto', 'fernanda.soto@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'fernanda.soto@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Diego Ramírez', 'diego.ramirez@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'diego.ramirez@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Martina Contreras', 'martina.contreras@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'martina.contreras@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Nicolás Araya', 'nicolas.araya@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'nicolas.araya@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Josefa Pizarro', 'josefa.pizarro@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'josefa.pizarro@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Cristóbal Reyes', 'cristobal.reyes@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'cristobal.reyes@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Florencia Navarro', 'florencia.navarro@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'florencia.navarro@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Agustín Espinoza', 'agustin.espinoza@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'agustin.espinoza@test.com');
INSERT INTO clientes (nombre, email) SELECT 'Emilia Salazar', 'emilia.salazar@test.com' WHERE NOT EXISTS (SELECT 1 FROM clientes WHERE email = 'emilia.salazar@test.com');
