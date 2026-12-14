package com.gaselvolcan.backend.service;
import com.gaselvolcan.backend.entity.Producto;
import com.gaselvolcan.backend.repository.ProductoRepository;
import net.datafaker.Faker;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
@ExtendWith(MockitoExtension.class)
class ProductoServiceTest {
@Mock ProductoRepository repository;
@InjectMocks ProductoService service;
Faker faker=new Faker();
@Test void guardaProductoConDatosFalsos(){Producto p=new Producto();p.setTitulo("Papas de prueba");p.setDescripcion(faker.lorem().sentence());p.setPrecio(2500);p.setStock(12);
when(repository.save(p)).thenReturn(p);Producto guardado=service.guardar(p);
assertEquals(p.getTitulo(),guardado.getTitulo());assertEquals(12,guardado.getStock());verify(repository).save(p);}
@Test void buscarProductoInexistente(){when(repository.findById(999L)).thenReturn(Optional.empty());assertTrue(service.buscarPorId(999L).isEmpty());}
@Test void eliminarProductoInexistente(){when(repository.existsById(999L)).thenReturn(false);assertFalse(service.eliminar(999L));verify(repository,never()).deleteById(anyLong());}
@Test void rechazaNombreQueEsSoloNumeros(){Producto p=new Producto();p.setTitulo("111");p.setPrecio(1200);p.setStock(5);
assertThrows(IllegalArgumentException.class,()->service.guardar(p));verify(repository,never()).save(any());}
@Test void rechazaPrecioNegativo(){Producto p=new Producto();p.setTitulo("Papas clásicas");p.setPrecio(-10);p.setStock(5);
assertThrows(IllegalArgumentException.class,()->service.guardar(p));verify(repository,never()).save(any());}
}
