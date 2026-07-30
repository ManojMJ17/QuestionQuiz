package com.mnoz.quiz_service.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mnoz.quiz_service.model.Quiz;

public interface QuizDao extends JpaRepository<Quiz, Integer>{

}
