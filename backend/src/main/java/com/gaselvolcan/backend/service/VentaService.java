package com.gaselvolcan.backend.service;
import com.gaselvolcan.backend.entity.Venta;
import com.gaselvolcan.backend.repository.VentaRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class VentaService {
    private final VentaRepository repository;
    private final org.springframework.jdbc.core.JdbcTemplate jdbc;

    public VentaService(VentaRepository repository, org.springframework.jdbc.core.JdbcTemplate jdbc) { this.repository = repository; this.jdbc=jdbc; }

    public List<Venta> obtenerTodos() { return repository.findAll(); }
    public Optional<Venta> buscarPorId(Long id) { return repository.findById(id); }
    public Venta guardar(Venta venta) { validar(venta); return repository.save(venta); }
    
    public Venta actualizar(Long id, Venta v) {
        validar(v);
        return repository.findById(id).map(ven -> {
            ven.setClienteId(v.getClienteId());
            ven.setTotal(v.getTotal());
            ven.setEstado(v.getEstado());
            ven.setDireccionEntrega(v.getDireccionEntrega());
            ven.setTelefonoContacto(v.getTelefonoContacto());
            ven.setRepartidorEmail(v.getRepartidorEmail());
            return repository.save(ven);
        }).orElse(null);
    }
    
    public static void validar(Venta v) {
        if (v == null || v.getClienteId() == null || v.getClienteId() < 1 || v.getTotal() == null || v.getTotal() <= 0
            || v.getEstado() == null || !java.util.Set.of("PENDIENTE", "ASIGNADO", "EN_REPARTO", "ENTREGADO", "CANCELADO").contains(v.getEstado()))
            throw new IllegalArgumentException("Venta: cliente, total positivo y estado válido son obligatorios.");
    }

    @org.springframework.transaction.annotation.Transactional
    public boolean eliminar(Long id) {
        if (repository.existsById(id)) { jdbc.update("DELETE FROM detalles_venta WHERE venta_id = ?", id); repository.deleteById(id); return true; }
        return false;
    }
}