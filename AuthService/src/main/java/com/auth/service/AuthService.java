package com.auth.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.auth.dao.AppUserDao;
import com.auth.model.AppUser;
import com.auth.util.JwtUtil;

@Service
public class AuthService {
	
	@Autowired
	private AppUserDao appUserDao;

	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private AuthenticationManager authenticationManager;
	
	@Autowired
	private JwtUtil jwtUtil;
 
	public ResponseEntity<String> registerUser(AppUser user) {
	
		AppUser newUser = new AppUser();
		
		newUser.setEmail(user.getEmail());
		newUser.setPassword(passwordEncoder.encode(user.getPassword()));
		newUser.setUsername(user.getUsername());
		
		appUserDao.save(newUser);
		
		return new ResponseEntity<>("Successfully registered", HttpStatus.CREATED);
	}

	public ResponseEntity<String> loginUser(String username, String password) {
		
		String token = jwtUtil.generateToken(username);
		
		authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
				
		return new ResponseEntity<>("Success, " + "Token : " + token, HttpStatus.OK);
	}
}
