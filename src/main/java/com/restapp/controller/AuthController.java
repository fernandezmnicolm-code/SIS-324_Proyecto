package com.restapp.controller;

import com.restapp.model.User;
import com.restapp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final org.springframework.security.authentication.AuthenticationManager authenticationManager;

    @Autowired
    public AuthController(UserService userService, org.springframework.security.authentication.AuthenticationManager authenticationManager) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            User registeredUser = userService.registerUser(user);
            return ResponseEntity.ok(registeredUser);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, jakarta.servlet.http.HttpServletRequest request) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        try {
            org.springframework.security.authentication.UsernamePasswordAuthenticationToken authReq = 
                new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(email, password);
            org.springframework.security.core.Authentication auth = authenticationManager.authenticate(authReq);
            
            org.springframework.security.core.context.SecurityContext sc = org.springframework.security.core.context.SecurityContextHolder.getContext();
            sc.setAuthentication(auth);
            
            jakarta.servlet.http.HttpSession session = request.getSession(true);
            session.setAttribute(org.springframework.security.web.context.HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY, sc);

            User user = userService.findByEmail(email).get();
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Login exitoso");
            response.put("user", user);
            response.put("redirect", "ADMIN".equals(user.getRole()) ? "/admin/dashboard" : "/customer/home");
            
            return ResponseEntity.ok(response);
        } catch (org.springframework.security.core.AuthenticationException e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Credenciales inválidas");
            return ResponseEntity.status(401).body(error);
        }
    }
}
