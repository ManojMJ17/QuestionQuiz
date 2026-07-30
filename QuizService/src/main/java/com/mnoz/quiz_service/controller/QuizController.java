package com.mnoz.quiz_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mnoz.quiz_service.model.QuestionWrapper;
import com.mnoz.quiz_service.model.Quiz;
import com.mnoz.quiz_service.model.QuizDto;
import com.mnoz.quiz_service.model.Response;
import com.mnoz.quiz_service.service.QuizService;

@RestController
@RequestMapping("quiz")
public class QuizController {

	@Autowired
	QuizService quizService;

	@PostMapping("create")
	public ResponseEntity<Quiz> createQuiz(@RequestBody QuizDto quizDto) {
		return quizService.createQuiz(quizDto.getCategoryName(), quizDto.getNumOfQuestions(), quizDto.getTitle());
	}

	@GetMapping("all")
	public ResponseEntity<List<Quiz>> getAllQuizzes() {
		return quizService.getAllQuizzes();
	}

	@GetMapping("category/{category}")
	public ResponseEntity<List<Quiz>> getQuizzesByCategory(@PathVariable String category) {
		return quizService.getQuizzesByCategory(category);
	}

	@GetMapping("{id}")
	public ResponseEntity<Quiz> getQuizById(@PathVariable Integer id) {
		return quizService.getQuizById(id);
	}

	@GetMapping("getQuestions/{id}")
	public ResponseEntity<List<QuestionWrapper>> getQuestions(@PathVariable Integer id) {
		return quizService.getQuestions(id);
	}

	@PostMapping("submit/{id}")
	public ResponseEntity<Integer> submitQuiz(@PathVariable Integer id, @RequestBody List<Response> res) {
		return quizService.submitQuiz(id, res);
	}
}
