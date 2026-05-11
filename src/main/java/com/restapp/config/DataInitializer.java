package com.restapp.config;

import com.restapp.model.User;
import com.restapp.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserService userService) {
        return args -> {
            System.out.println("--- Iniciando Prueba de Concepto ---");
            
            try {
                // 1. Registro de un Administrador
                User admin = new User("Admin RestApp", "admin@restapp.com", "admin123", "ADMIN");
                userService.registerUser(admin);
                System.out.println("Usuario ADMIN registrado con éxito.");

                // 2. Registro de un Cliente
                User cliente = new User("Juan Perez", "juan@gmail.com", "perez456", "CLIENTE");
                userService.registerUser(cliente);
                System.out.println("Usuario CLIENTE registrado con éxito.");

                // 3. Intento de registro con correo duplicado (Debe fallar)
                try {
                    User duplicado = new User("Copia", "juan@gmail.com", "pass", "CLIENTE");
                    userService.registerUser(duplicado);
                } catch (RuntimeException e) {
                    System.out.println("Validación Exitosa: " + e.getMessage());
                }

                // 4. Prueba de Login Exitoso
                userService.validateLogin("admin@restapp.com", "admin123").ifPresent(u -> 
                    System.out.println("Login Exitoso para: " + u.getFullName() + " [Rol: " + u.getRole() + "]")
                );

                // 5. Prueba de Login Fallido
                if (userService.validateLogin("admin@restapp.com", "wrongpass").isEmpty()) {
                    System.out.println("Validación Exitosa: Login fallido con contraseña incorrecta.");
                }

            } catch (Exception e) {
                System.out.println("Error en la inicialización: " + e.getMessage());
            }
            
            System.out.println("--- Fin de Prueba de Concepto ---");
        };
    }
}
