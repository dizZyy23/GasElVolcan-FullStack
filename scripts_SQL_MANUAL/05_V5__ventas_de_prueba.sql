USE snackshop_db;
-- Ventas de ejemplo para probar el módulo de ventas en Swagger.
-- Se relacionan por correo, sin asumir que los clientes comienzan en ID 1.
-- No se borran ventas previas ni se modifica AUTO_INCREMENT.
-- Si ya existe la misma venta de ejemplo (cliente, total y estado), se omite.

-- Venta de prueba 01
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 3590, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 20 DAY)
FROM clientes c
WHERE c.email = 'matias.gonzalez@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 3590 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 02
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 4290, 'PAGADA', DATE_SUB(NOW(), INTERVAL 19 DAY)
FROM clientes c
WHERE c.email = 'valentina.rojas@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 4290 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 03
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 5790, 'PENDIENTE', DATE_SUB(NOW(), INTERVAL 18 DAY)
FROM clientes c
WHERE c.email = 'sebastian.munoz@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 5790 AND v.estado = 'PENDIENTE'
  );

-- Venta de prueba 04
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 6490, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 17 DAY)
FROM clientes c
WHERE c.email = 'camila.fernandez@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 6490 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 05
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 2990, 'PAGADA', DATE_SUB(NOW(), INTERVAL 16 DAY)
FROM clientes c
WHERE c.email = 'joaquin.herrera@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 2990 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 06
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 7990, 'ENVIADA', DATE_SUB(NOW(), INTERVAL 15 DAY)
FROM clientes c
WHERE c.email = 'antonia.silva@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 7990 AND v.estado = 'ENVIADA'
  );

-- Venta de prueba 07
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 4890, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 14 DAY)
FROM clientes c
WHERE c.email = 'benjamin.torres@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 4890 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 08
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 6990, 'PENDIENTE', DATE_SUB(NOW(), INTERVAL 13 DAY)
FROM clientes c
WHERE c.email = 'catalina.morales@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 6990 AND v.estado = 'PENDIENTE'
  );

-- Venta de prueba 09
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 5490, 'PAGADA', DATE_SUB(NOW(), INTERVAL 12 DAY)
FROM clientes c
WHERE c.email = 'vicente.castro@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 5490 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 10
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 3890, 'ENVIADA', DATE_SUB(NOW(), INTERVAL 11 DAY)
FROM clientes c
WHERE c.email = 'isidora.vargas@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 3890 AND v.estado = 'ENVIADA'
  );

-- Venta de prueba 11
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 8990, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 10 DAY)
FROM clientes c
WHERE c.email = 'tomas.fuentes@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 8990 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 12
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 4590, 'PAGADA', DATE_SUB(NOW(), INTERVAL 9 DAY)
FROM clientes c
WHERE c.email = 'fernanda.soto@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 4590 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 13
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 7290, 'PENDIENTE', DATE_SUB(NOW(), INTERVAL 8 DAY)
FROM clientes c
WHERE c.email = 'diego.ramirez@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 7290 AND v.estado = 'PENDIENTE'
  );

-- Venta de prueba 14
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 3290, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 7 DAY)
FROM clientes c
WHERE c.email = 'martina.contreras@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 3290 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 15
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 6190, 'PAGADA', DATE_SUB(NOW(), INTERVAL 6 DAY)
FROM clientes c
WHERE c.email = 'nicolas.araya@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 6190 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 16
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 8390, 'ENVIADA', DATE_SUB(NOW(), INTERVAL 5 DAY)
FROM clientes c
WHERE c.email = 'josefa.pizarro@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 8390 AND v.estado = 'ENVIADA'
  );

-- Venta de prueba 17
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 5190, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 4 DAY)
FROM clientes c
WHERE c.email = 'cristobal.reyes@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 5190 AND v.estado = 'ENTREGADA'
  );

-- Venta de prueba 18
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 9490, 'PENDIENTE', DATE_SUB(NOW(), INTERVAL 3 DAY)
FROM clientes c
WHERE c.email = 'florencia.navarro@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 9490 AND v.estado = 'PENDIENTE'
  );

-- Venta de prueba 19
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 6790, 'PAGADA', DATE_SUB(NOW(), INTERVAL 2 DAY)
FROM clientes c
WHERE c.email = 'agustin.espinoza@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 6790 AND v.estado = 'PAGADA'
  );

-- Venta de prueba 20
INSERT INTO ventas (cliente_id, total, estado, fecha)
SELECT c.id, 4190, 'ENTREGADA', DATE_SUB(NOW(), INTERVAL 1 DAY)
FROM clientes c
WHERE c.email = 'emilia.salazar@test.com'
  AND NOT EXISTS (
      SELECT 1 FROM ventas v
      WHERE v.cliente_id = c.id AND v.total = 4190 AND v.estado = 'ENTREGADA'
  );
