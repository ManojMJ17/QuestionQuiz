package com.mnoz.qs.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.mnoz.qs.dao.QuestionDao;
import com.mnoz.qs.model.Question;
import com.mnoz.qs.model.QuestionWrapper;
import com.mnoz.qs.model.Response;

@Service
public class QuestionService {

	@Autowired
	QuestionDao questionDao;

	public ResponseEntity<List<Question>> getAllQuestions() {
		try {
		
			return new ResponseEntity<>(questionDao.findAll(), HttpStatus.OK);

		} catch (Exception e) {
			e.printStackTrace();
		}
		return new ResponseEntity<>(new ArrayList<>(), HttpStatus.BAD_REQUEST);
	}

	public ResponseEntity<List<String>> getCategories() {
		try {
			return new ResponseEntity<>(questionDao.findDistinctCategories(), HttpStatus.OK);

		} catch (Exception e) {
			e.printStackTrace();
		}
		return new ResponseEntity<>(new ArrayList<>(), HttpStatus.BAD_REQUEST);
	}

	public ResponseEntity<List<Question>> getQuestionsByCategory(String category) {
		try {
			return new ResponseEntity<>(questionDao.findByCategory(category), HttpStatus.OK);

		} catch (Exception e) {
			e.printStackTrace();
		}
		return new ResponseEntity<>(new ArrayList<>(), HttpStatus.BAD_REQUEST);

	}

	public ResponseEntity<String> addQuestion(Question q) {
		try {
			questionDao.save(q);
			return new ResponseEntity<>("success", HttpStatus.CREATED);

		} catch (Exception e) {
			e.printStackTrace();
		}
		return new ResponseEntity<>("Failed", HttpStatus.NOT_ACCEPTABLE);
	}

	public ResponseEntity<List<Integer>> getQuestionsForQuiz(String category, Integer numOfquestions) {
		List<Integer> questions = questionDao.findRandomQuesitonsByCategory(category, numOfquestions);

		return new ResponseEntity<>(questions, HttpStatus.OK);
	}

	public ResponseEntity<List<QuestionWrapper>> getQuestionsFromId(List<Integer> questionsId) {
		List<Question> questionsFromDb = new ArrayList<>();

		for (Integer id : questionsId) {
			questionsFromDb.add(questionDao.findById(id).get());
		}

		List<QuestionWrapper> questionsForQuiz = new ArrayList<>();

		for (Question q : questionsFromDb) {
			questionsForQuiz.add(new QuestionWrapper(q.getId(), q.getQuestionTitle(), q.getOption1(), q.getOption2(),
					q.getOption3(), q.getOption4()));
		}

		return new ResponseEntity<>(questionsForQuiz, HttpStatus.OK);
	}

	public ResponseEntity<Integer> getScore(List<Response> response) {

		int correct = 0;

		for (Response res : response) {
			Question question = questionDao.findById(res.getId()).get();

			if (res.getResponse().equals(question.getRightAnswer()))
				correct++;
		}

		return new ResponseEntity<>(correct, HttpStatus.OK);
	}

}
