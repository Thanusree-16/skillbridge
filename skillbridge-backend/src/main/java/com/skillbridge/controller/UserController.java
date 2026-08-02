package com.skillbridge.controller;
import com.skillbridge.dto.RegisterRequest;
import com.skillbridge.dto.RegisterResponse;
import com.skillbridge.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.skillbridge.dto.LoginRequest;
import com.skillbridge.dto.LoginResponse;
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin("*")

public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public RegisterResponse register(@Valid @RequestBody RegisterRequest request) {
        return userService.register(request);
    }
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        System.out.println("=== LOGIN API HIT ===");
        System.out.println("Email: " + request.getEmail());
        System.out.println("Password: '" + request.getPassword() + "'");
        return userService.login(request);
    }
}