-- Adaptación de las ventas como pedidos a domicilio para Gas El Volcán.
ALTER TABLE ventas
 ADD COLUMN direccion_entrega VARCHAR(250),
 ADD COLUMN telefono_contacto VARCHAR(20),
 ADD COLUMN repartidor_email VARCHAR(150),
 ADD COLUMN metodo_pago VARCHAR(30) NOT NULL DEFAULT 'EFECTIVO',
 ADD COLUMN pago_registrado BOOLEAN NOT NULL DEFAULT FALSE,
 ADD COLUMN fecha_entrega DATETIME NULL;
INSERT INTO roles (nombre) VALUES ('OPERADORA'),('REPARTIDOR') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO usuarios (nombre,email,password,rol_id)
 VALUES ('Operadora Demo','operadora@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='OPERADORA')),
 ('Repartidor 1','repartidor1@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='REPARTIDOR')),
 ('Repartidor 2','repartidor2@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='REPARTIDOR')),
 ('Repartidor 3','repartidor3@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='REPARTIDOR'));
UPDATE ventas SET direccion_entrega='Chillán, Ñuble (pedido de ejemplo)',telefono_contacto='+56911111111' WHERE direccion_entrega IS NULL;
