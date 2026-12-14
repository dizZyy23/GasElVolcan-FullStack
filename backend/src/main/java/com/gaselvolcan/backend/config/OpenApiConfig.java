package com.gaselvolcan.backend.config;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.security.*;
import org.springframework.context.annotation.*;
@Configuration public class OpenApiConfig {
@Bean OpenAPI api(){return new OpenAPI().info(new Info().title("Gas El Volcán API").version("v1").description("API de Gas El Volcán: cilindros, clientes, pedidos y reparto. Para modificar datos, inicia sesión y usa el token en Authorize."))
.components(new Components().addSecuritySchemes("bearerAuth",new SecurityScheme().type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")))
;}}
