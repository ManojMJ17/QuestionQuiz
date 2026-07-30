export interface Question {
  id: number
  questionTitle: string
  option1: string
  option2: string
  option3: string
  option4: string
  rightAnswer: string
  difficultylevel: string | null
  category: string
}

/** Question shape returned during quiz-taking — no right answer included. */
export interface QuestionWrapper {
  id: number
  questionTitle: string
  option1: string
  option2: string
  option3: string
  option4: string
}

/** A single submitted answer: question id + the option text chosen. */
export interface QuizAnswer {
  id: number
  response: string
}

export interface Quiz {
  id: number
  title: string
  category: string | null
  questions: number[]
}

export interface CreateQuizRequest {
  categoryName: string
  numOfQuestions: number
  title: string
}
