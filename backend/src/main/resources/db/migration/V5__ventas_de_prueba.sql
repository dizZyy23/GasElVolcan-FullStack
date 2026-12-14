-- Pedidos de ejemplo. Los importes son referenciales, no precios reales de mercado.
INSERT INTO ventas (cliente_id,total,estado,fecha) SELECT id,25900,'PENDIENTE',NOW() FROM clientes WHERE email='matias.gonzalez@test.com';
INSERT INTO ventas (cliente_id,total,estado,fecha) SELECT id,32900,'PENDIENTE',NOW() FROM clientes WHERE email='valentina.rojas@test.com';

-- Dos pedidos previos sin detalle de productos, únicamente como ejemplo de gestión.
