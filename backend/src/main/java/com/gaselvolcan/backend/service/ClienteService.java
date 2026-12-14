package com.gaselvolcan.backend.service;
import com.gaselvolcan.backend.entity.Cliente;
import com.gaselvolcan.backend.repository.ClienteRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.util.List;
import java.util.Optional;

@Service
public class ClienteService {
    private final ClienteRepository repository;
    private final PasswordEncoder encoder;

    public ClienteService(ClienteRepository repository, PasswordEncoder encoder) { this.repository = repository; this.encoder = encoder; }

    public List<Cliente> obtenerTodos() { return repository.findAll(); }
    public Optional<Cliente> buscarPorId(Long id) { return repository.findById(id); }
    public Cliente guardar(Cliente cliente) { validar(cliente); if(cliente.getPassword()!=null) cliente.setPassword(encoder.encode(cliente.getPassword())); return repository.save(cliente); }
    
    public Cliente actualizar(Long id, Cliente c) {
        validar(c);
        return repository.findById(id).map(cli -> {
            cli.setNombre(c.getNombre());
            cli.setEmail(c.getEmail());
            if(c.getPassword()!=null && !c.getPassword().isBlank()) cli.setPassword(encoder.encode(c.getPassword()));
            return repository.save(cli);
        }).orElse(null);
    }
    
    public static void validar(Cliente c) {
        if (c == null || c.getNombre() == null || c.getNombre().trim().length() < 3
            || c.getEmail() == null || !c.getEmail().matches("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"))
            throw new IllegalArgumentException("Cliente: escribe un nombre de al menos 3 caracteres y un correo válido.");
    }

    public boolean eliminar(Long id) {
        if (repository.existsById(id)) { repository.deleteById(id); return true; }
        return false;
    }
}