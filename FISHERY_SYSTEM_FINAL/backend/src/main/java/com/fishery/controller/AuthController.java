package com.fishery.controller;

import com.fishery.model.User;
import com.fishery.repository.UserRepository;
import com.fishery.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtUtil jwt;

    public AuthController(UserRepository users, PasswordEncoder encoder, JwtUtil jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public record LoginRequest(String username, String password) {}

    public record RegisterRequest(String username, String password, String fullName) {}

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        User user = users.findByUsername(req.username()).orElse(null);
        if (user == null || !encoder.matches(req.password(), user.getPassword())) {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid username or password"));
        }
        String token = jwt.generate(user.getUsername(), user.getRole());
        return ResponseEntity.ok(Map.of(
                "token", token,
                "username", user.getUsername(),
                "fullName", user.getFullName(),
                "role", user.getRole()));
    }

    /** Create a new account. New users get the STAFF role (Authorized Staff). */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        String username = req.username() == null ? "" : req.username().trim();
        String password = req.password() == null ? "" : req.password();
        String fullName = req.fullName() == null ? "" : req.fullName().trim();

        if (username.length() < 3 || username.length() > 50) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username must be 3 to 50 characters"));
        }
        if (password.length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("message", "Password must be at least 6 characters"));
        }
        if (fullName.isEmpty() || fullName.length() > 100) {
            return ResponseEntity.badRequest().body(Map.of("message", "Full name is required (max 100 characters)"));
        }
        if (users.findByUsername(username).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "That username is already taken"));
        }

        User user = new User(username, encoder.encode(password), fullName, "STAFF");
        users.save(user);

        String token = jwt.generate(user.getUsername(), user.getRole());
        return ResponseEntity.ok(Map.of(
                "token", token,
                "username", user.getUsername(),
                "fullName", user.getFullName(),
                "role", user.getRole(),
                "message", "Account created. You are logged in."));
    }
}
