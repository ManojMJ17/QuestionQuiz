package com.auth.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.auth.dao.AppUserDao;
import com.auth.model.AppUser;

@Service
public class MyUserDetailsService implements UserDetailsService {

	@Autowired
	private AppUserDao appUserDao;

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
	
		AppUser appUser = appUserDao.findByUsername(username);
		
		if (appUser == null) {
			throw new UsernameNotFoundException("User not found");
		}

		return User.builder()
				.username(appUser.getUsername())
				.password(appUser.getPassword())
				.roles("USER")
				.build();
	}

}
