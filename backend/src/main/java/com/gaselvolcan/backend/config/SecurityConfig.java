package com.gaselvolcan.backend.config;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;

import com.gaselvolcan.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import java.util.List;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
@Configuration
public class SecurityConfig {
@Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder();}
@Bean UserDetailsService userDetailsService(UsuarioRepository repo){return email -> repo.findByEmail(email)
.map(u -> User.withUsername(u.getEmail()).password(u.getPassword()).roles(u.getRol().getNombre()).build())
.orElseThrow(()->new UsernameNotFoundException("Usuario no encontrado"));}
@Bean JwtEncoder jwtEncoder(@Value("${app.jwt.secret}") String secret){return new NimbusJwtEncoder(new ImmutableSecret<>(secret.getBytes(StandardCharsets.UTF_8)));}
@Bean JwtDecoder jwtDecoder(@Value("${app.jwt.secret}") String secret){return NimbusJwtDecoder.withSecretKey(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),"HmacSHA256")).macAlgorithm(MacAlgorithm.HS256).build();}
@Bean
CorsConfigurationSource corsConfigurationSource() {
  CorsConfiguration config = new CorsConfiguration();
  config.setAllowedOrigins(List.of("http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"));
  config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
  config.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept"));
  UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
  source.registerCorsConfiguration("/api/**", config);
  return source;
}
@Bean SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
return http.cors(Customizer.withDefaults()).csrf(csrf->csrf.disable()).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
.authorizeHttpRequests(auth->auth.requestMatchers("/api/v1/auth/**","/swagger-ui/**","/swagger-ui.html","/v3/api-docs/**","/error").permitAll()
.requestMatchers(HttpMethod.GET,"/api/v1/productos/**").permitAll()
.requestMatchers(HttpMethod.POST,"/api/v1/productos/**").hasRole("ADMIN")
.requestMatchers(HttpMethod.PUT,"/api/v1/productos/**").hasRole("ADMIN")
.requestMatchers(HttpMethod.DELETE,"/api/v1/productos/**").hasRole("ADMIN")
.requestMatchers(HttpMethod.POST,"/api/v1/compras").hasAnyRole("USER","ADMIN")
.requestMatchers(HttpMethod.GET,"/api/v1/pedidos/mis").hasAnyRole("USER","ADMIN","OPERADORA","REPARTIDOR")
.requestMatchers("/api/v1/pedidos/**").hasAnyRole("ADMIN","OPERADORA","REPARTIDOR")
.requestMatchers("/api/v1/clientes/**", "/api/v1/ventas/**").hasRole("ADMIN")
.anyRequest().authenticated())
.oauth2ResourceServer(o->o.jwt(jwt->{JwtAuthenticationConverter converter=new JwtAuthenticationConverter();converter.setJwtGrantedAuthoritiesConverter(token -> {String role=token.getClaimAsString("role");return role==null?List.of():List.of(new SimpleGrantedAuthority("ROLE_"+role));});jwt.jwtAuthenticationConverter(converter);})).build();}
}
