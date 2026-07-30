package com.mnoz.qs.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mnoz.qs.model.Question;
import com.mnoz.qs.model.QuestionWrapper;
import com.mnoz.qs.model.Response;
import com.mnoz.qs.service.QuestionService;

@RestController
@RequestMapping("question")
public class QuestionController {

	@Autowired
	QuestionService questionService;

	@Autowired
	private Environment env;

	@GetMapping("allQuestions")
	public ResponseEntity<List<Question>> getAllQuestions() {
		System.out.println("Request handled by port: "
	            + env.getProperty("local.server.port"));
		return questionService.getAllQuestions();
	}

	@GetMapping("categories")
	public ResponseEntity<List<String>> getCategories() {
		return questionService.getCategories();
	}

	@GetMapping("category/{category}")
	public ResponseEntity<List<Question>> getQuestionsByCategory(@PathVariable String category) {
		return questionService.getQuestionsByCategory(category);
	}

	@PostMapping("add")
	public ResponseEntity<String> addQuestion(@RequestBody Question q) {
		return questionService.addQuestion(q);
	}

	@GetMapping("generate")
	public ResponseEntity<List<Integer>> generateQuestionsForQuiz(@RequestParam String categoryName,
			@RequestParam Integer numOfquestions) {
		return questionService.getQuestionsForQuiz(categoryName, numOfquestions);
	}

	@PostMapping("getQuestionFromId")
	public ResponseEntity<List<QuestionWrapper>> getQuestionsFromId(@RequestBody List<Integer> questionsId) {
		System.out.println(env.getProperty("local.server.port"));
		return questionService.getQuestionsFromId(questionsId);
	}

	@PostMapping("getScore")
	public ResponseEntity<Integer> getScore(@RequestBody List<Response> response) {
		return questionService.getScore(response);
	}
}
