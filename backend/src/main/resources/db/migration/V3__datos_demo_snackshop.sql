-- GAS EL VOLCÁN DATOS DEMO / MySQL 8+ / exclusivamente para DESARROLLO y PRUEBAS
-- Compatible con esquema V1 y catálogos V2 del ZIP sprint 2. Ejecución única en base vacía.
-- Contraseña de los usuarios DEMO: SnackDemo2026! (BCrypt, no usar en producción).
-- NO añadir usuarios de prueba ni esta contraseña a producción.

INSERT INTO roles (nombre) VALUES ('USER'),('ADMIN') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO estados_pedido (nombre) VALUES ('PENDIENTE'),('PAGADO'),('ENVIADO'),('ENTREGADO'),('CANCELADO') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO metodos_pago (nombre) VALUES ('EFECTIVO'),('TARJETA'),('TRANSFERENCIA') ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
INSERT INTO regiones (id,nombre) VALUES (1,'Región de Ñuble'),(2,'Región de Valparaíso'),(3,'Región del Biobío');
INSERT INTO comunas (id,nombre,region_id) VALUES (1,'Chillán',1),(2,'Chillán Viejo',1),(3,'San Carlos',1),(4,'Viña del Mar',2),(5,'Concepción',3);
INSERT INTO categorias (id,nombre,descripcion) VALUES (1,'Cilindros','Gas licuado'),(2,'Servicios','Reparto a domicilio'),(3,'Atención','Asistencia de entregas'),(4,'Clientes','Atención de clientes'),(5,'Otros','Otras gestiones');
INSERT INTO marcas (id,nombre) VALUES (1,'Gas El Volcán'),(2,'Gas doméstico'),(3,'Distribución'),(4,'Cilindros'),(5,'Servicio local'),(6,'El Volcán'),(7,'Bodega');
INSERT INTO usuarios (id,nombre,email,password,rol_id) VALUES
 (1,'Administrador Demo','admin@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='ADMIN')),
 (2,'Camila Torres','camila@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='USER')),
 (3,'Diego Rojas','diego@gaselvolcan.test','$2a$10$aSdOkRZhW.i3yhiM1j73leuFcbjKv4/QTrZSScXQ./jvB1mLqmf.a',(SELECT id FROM roles WHERE nombre='USER'));
INSERT INTO direcciones (id,usuario_id,calle,numero,depto_casa,comuna_id) VALUES (1,2,'Avenida Concha y Toro','1200',NULL,1),(2,3,'Vicuña Mackenna','450','Casa 2',3),(3,1,'Alameda','100',NULL,2);
INSERT INTO productos (id,titulo,descripcion,precio,imagen,stock,categoria_id,marca_id) VALUES
 (1,'Cilindro de gas 5 kg','Formato compacto para hogares que necesitan menor consumo. Precio referencial para fines académicos.',15500,NULL,40,1,1),
 (2,'Cilindro de gas 11 kg','Formato familiar para uso doméstico. Precio referencial para fines académicos.',25900,NULL,55,1,1),
 (3,'Cilindro de gas 15 kg','Formato de mayor capacidad para hogares y negocios. Precio referencial para fines académicos.',32900,NULL,35,1,1);
