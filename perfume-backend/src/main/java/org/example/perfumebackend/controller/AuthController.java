package org.example.perfumebackend.controller;

import lombok.RequiredArgsConstructor;
import org.example.perfumebackend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    record LoginRequest(String username, String password) {}
    record RegisterRequest(String username, String password) {}

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {
       String returnString =authService.login(request.username, request.password);
       return ResponseEntity.ok(returnString);
    }

//    @PostMapping("/register")
//    public ResponseEntity<String> register(@RequestBody RegisterRequest registerRequest) {
//      String returnString = authService.register(registerRequest.username, registerRequest.password);
//      return ResponseEntity.ok(returnString);
//    }
}
