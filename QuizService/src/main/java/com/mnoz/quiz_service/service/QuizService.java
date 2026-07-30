package com.mnoz.quiz_service.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mnoz.quiz_service.dao.QuizDao;
import com.mnoz.quiz_service.model.QuestionWrapper;
import com.mnoz.quiz_service.model.Quiz;
import com.mnoz.quiz_service.model.Response;
import com.mnoz.quiz_service.service.feign.QuizInterface;

@Service
public class QuizService {

	@Autowired
	QuizDao quizDao;

	@Autowired
	QuizInterface quizInterface;

	public ResponseEntity<Quiz> createQuiz(String category, int numQ, String title) {

		List<Integer> questions = quizInterface.generateQuestionsForQuiz(category, numQ).getBody();
		Quiz quiz = new Quiz();
		quiz.setTitle(title);
		quiz.setCategory(category);
		quiz.setQuestions(questions);

		Quiz saved = quizDao.save(quiz);

		return new ResponseEntity<>(saved, HttpStatus.CREATED);
	}

	public ResponseEntity<List<Quiz>> getAllQuizzes() {
		return new ResponseEntity<>(quizDao.findAll(), HttpStatus.OK);
	}

	public ResponseEntity<List<Quiz>> getQuizzesByCategory(String category) {
		return new ResponseEntity<>(quizDao.findByCategory(category), HttpStatus.OK);
	}

	public ResponseEntity<Quiz> getQuizById(Integer id) {
		return quizDao.findById(id)
				.map(quiz -> new ResponseEntity<>(quiz, HttpStatus.OK))
				.orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
	}

	public ResponseEntity<List<QuestionWrapper>> getQuestions(Integer id) {

		Quiz quiz = quizDao.findById(id).get();
		List<Integer> questionIds = quiz.getQuestions();
		ResponseEntity<List<QuestionWrapper>> questions = quizInterface.getQuestionsFromId(questionIds);

		return questions;
	}

	public ResponseEntity<Integer> submitQuiz(Integer id, List<Response> res) {
		ResponseEntity<Integer> correct = quizInterface.getScore(res);

		return correct;
	}
}
