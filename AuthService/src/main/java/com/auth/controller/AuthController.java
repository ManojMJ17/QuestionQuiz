package com.auth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.auth.model.AppUser;
import com.auth.model.LoginRequest;
import com.auth.service.AuthService;

@RestController
@RequestMapping("auth")
public class AuthController {

	@Autowired
	AuthService authService;

	@PostMapping("/register")
	public ResponseEntity<String> createUser(@RequestBody AppUser user) {
		return authService.registerUser(user);
	}
	
	@PostMapping("/login")
	public ResponseEntity<String> loginUser(@RequestBody LoginRequest loginRequest){
		return authService.loginUser(loginRequest.getUsername(), loginRequest.getPassword());
	}

	@GetMapping("/test")
	public String getLogin() {
		return "Logged in";
	}
}
