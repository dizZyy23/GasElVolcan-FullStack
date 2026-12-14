USE snackshop_db;
-- SNACKSHOP DATOS DEMO / MySQL 8+ / exclusivamente para DESARROLLO y PRUEBAS
-- Compatible con esquema V1 y catálogos V2 del ZIP sprint 2. Ejecución única en base vacía.
-- Contraseña de los usuarios DEMO: SnackDemo2026! (BCrypt, no usar en producción).
-- NO añadir usuarios de prueba ni esta contraseña a producción.

INSERT INTO roles (nombre) VALUES ('USER'),('ADMIN') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO estados_pedido (nombre) VALUES ('PENDIENTE'),('PAGADO'),('ENVIADO'),('ENTREGADO'),('CANCELADO') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO metodos_pago (nombre) VALUES ('EFECTIVO'),('TARJETA'),('TRANSFERENCIA') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO regiones (id,nombre) VALUES (1,'Región Metropolitana de Santiago'),(2,'Región de Valparaíso'),(3,'Región del Biobío');
INSERT INTO comunas (id,nombre,region_id) VALUES (1,'Puente Alto',1),(2,'Santiago',1),(3,'La Florida',1),(4,'Viña del Mar',2),(5,'Concepción',3);
INSERT INTO categorias (id,nombre,descripcion) VALUES (1,'Snacks','Papas, ramitas y aperitivos'),(2,'Dulces','Chocolates, galletas y golosinas'),(3,'Bebidas','Bebidas y jugos'),(4,'Frutos secos','Maní y mezclas'),(5,'Colaciones','Productos para llevar');
INSERT INTO marcas (id,nombre) VALUES (1,'Lays'),(2,'Evercrisp'),(3,'Doritos'),(4,'Costa'),(5,'Coca-Cola'),(6,'Cachantun'),(7,'Watts');
INSERT INTO usuarios (id,nombre,email,password,rol_id) VALUES
 (1,'Administrador Demo','admin@snackshop.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='ADMIN')),
 (2,'Camila Torres','camila@snackshop.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='USER')),
 (3,'Diego Rojas','diego@snackshop.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='USER'));
INSERT INTO direcciones (id,usuario_id,calle,numero,depto_casa,comuna_id) VALUES (1,2,'Avenida Concha y Toro','1200',NULL,1),(2,3,'Vicuña Mackenna','450','Casa 2',3),(3,1,'Alameda','100',NULL,2);
INSERT INTO productos (id,titulo,descripcion,precio,imagen,stock,categoria_id,marca_id) VALUES
 (1,'Papas fritas clásicas','Papas saladas bolsa 150 g',1990,NULL,45,1,1),
 (2,'Papas corte ondulado','Papas onduladas 150 g',2190,NULL,32,1,1),
 (3,'Papas sabor queso','Papas sabor queso 140 g',2290,NULL,27,1,1),
 (4,'Ramitas saladas','Ramitas 120 g',1490,NULL,40,1,2),
 (5,'Ramitas queso','Ramitas queso 120 g',1590,NULL,38,1,2),
 (6,'Doritos queso','Tortillas sabor queso 150 g',2490,NULL,28,1,3),
 (7,'Doritos picante','Tortillas picantes 150 g',2590,NULL,26,1,3),
 (8,'Chocolate leche','Chocolate leche 100 g',1790,NULL,35,2,4),
 (9,'Galletas rellenas','Galletas de chocolate 120 g',1290,NULL,55,2,4),
 (10,'Gomitas frutales','Gomitas surtidas 100 g',990,NULL,50,2,4),
 (11,'Bebida cola 1.5 L','Bebida gaseosa sabor cola',2290,NULL,30,3,5),
 (12,'Bebida cola 500 ml','Bebida individual sabor cola',1190,NULL,60,3,5),
 (13,'Bebida sin azúcar 1.5 L','Bebida cola sin azúcar',2290,NULL,24,3,5),
 (14,'Agua mineral 500 ml','Agua embotellada sin gas',890,NULL,70,3,6),
 (15,'Agua mineral con gas','Agua embotellada con gas 500 ml',890,NULL,44,3,6),
 (16,'Jugo naranja 1 L','Jugo de fruta de naranja',1890,NULL,25,3,7),
 (17,'Jugo durazno 1 L','Jugo de fruta de durazno',1890,NULL,24,3,7),
 (18,'Maní salado','Maní tostado 180 g',1590,NULL,30,4,2),
 (19,'Mix frutos secos','Mezcla de frutos secos 150 g',2990,NULL,19,4,2),
 (20,'Barra cereal','Barra de cereal 35 g',790,NULL,85,5,4);
INSERT INTO pedidos (id,usuario_id,direccion_id,metodo_pago_id,estado_id,fecha_pedido,total) VALUES
 (1,2,1,(SELECT id FROM metodos_pago WHERE nombre='TARJETA'),(SELECT id FROM estados_pedido WHERE nombre='ENTREGADO'),DATE_SUB(NOW(), INTERVAL 5 DAY),5170),
 (2,3,2,(SELECT id FROM metodos_pago WHERE nombre='EFECTIVO'),(SELECT id FROM estados_pedido WHERE nombre='PENDIENTE'),DATE_SUB(NOW(), INTERVAL 4 DAY),7070),
 (3,2,1,(SELECT id FROM metodos_pago WHERE nombre='TRANSFERENCIA'),(SELECT id FROM estados_pedido WHERE nombre='PAGADO'),DATE_SUB(NOW(), INTERVAL 3 DAY),6550),
 (4,3,2,(SELECT id FROM metodos_pago WHERE nombre='TARJETA'),(SELECT id FROM estados_pedido WHERE nombre='ENVIADO'),DATE_SUB(NOW(), INTERVAL 2 DAY),4960),
 (5,1,3,(SELECT id FROM metodos_pago WHERE nombre='TARJETA'),(SELECT id FROM estados_pedido WHERE nombre='ENTREGADO'),DATE_SUB(NOW(), INTERVAL 1 DAY),5050);
INSERT INTO detalles_pedido (id,pedido_id,producto_id,cantidad,precio_unitario) VALUES
 (1,1,1,2,1990),
 (2,1,12,1,1190),
 (3,2,6,1,2490),
 (4,2,11,2,2290),
 (5,3,8,2,1790),
 (6,3,10,3,990),
 (7,4,18,2,1590),
 (8,4,14,2,890),
 (9,5,20,4,790),
 (10,5,16,1,1890);


