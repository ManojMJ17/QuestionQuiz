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

	public ResponseEntity<String> createQuiz(String category, int numQ, String title) {

		List<Integer> questions = quizInterface.generateQuestionsForQuiz(category, numQ).getBody();
		Quiz quiz = new Quiz();
		quiz.setTitle(title);
		quiz.setQuestions(questions);

		quizDao.save(quiz);

		return new ResponseEntity<>("Success", HttpStatus.CREATED);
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
