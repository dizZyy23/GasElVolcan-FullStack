package com.gaselvolcan.backend.service;
import com.gaselvolcan.backend.entity.Producto;
import com.gaselvolcan.backend.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {
    private final ProductoRepository repository;

    public ProductoService(ProductoRepository repository) { this.repository = repository; }

    public List<Producto> obtenerTodos() { return repository.findAll(); }
    public Optional<Producto> buscarPorId(Long id) { return repository.findById(id); }
    public Producto guardar(Producto producto) { validar(producto); return repository.save(producto); }
    
    public Producto actualizar(Long id, Producto p) {
        validar(p);
        return repository.findById(id).map(prod -> {
            prod.setTitulo(p.getTitulo());
            prod.setDescripcion(p.getDescripcion());
            prod.setPrecio(p.getPrecio());
            prod.setStock(p.getStock());
            prod.setImagen(p.getImagen());
            return repository.save(prod);
        }).orElse(null);
    }
    
    public static void validar(Producto p) {
        if (p == null) throw new IllegalArgumentException("Faltan datos del producto.");
        String nombre = p.getTitulo() == null ? "" : p.getTitulo().trim();
        if (nombre.length() < 3 || nombre.length() > 100
                || !nombre.matches(".*[\\p{L}].*")
                || !nombre.matches("[\\p{L}\\p{N} .,'()/-]+")) {
            throw new IllegalArgumentException("El nombre debe tener entre 3 y 100 caracteres, incluir letras y no contener símbolos inválidos.");
        }
        if (p.getPrecio() == null || p.getPrecio() <= 0)
            throw new IllegalArgumentException("El precio debe ser un entero mayor que cero.");
        if (p.getStock() == null || p.getStock() < 0)
            throw new IllegalArgumentException("El stock no puede ser negativo.");
        if (p.getDescripcion() != null && p.getDescripcion().length() > 500)
            throw new IllegalArgumentException("La descripción puede tener hasta 500 caracteres.");
    }

    public boolean eliminar(Long id) {
        if (repository.existsById(id)) { repository.deleteById(id); return true; }
        return false;
    }
}