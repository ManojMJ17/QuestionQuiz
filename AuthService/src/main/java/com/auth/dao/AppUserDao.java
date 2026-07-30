package com.auth.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.auth.model.AppUser;

@Repository
public interface AppUserDao extends JpaRepository<AppUser, Integer> {
	AppUser findByUsername(String username);
}
