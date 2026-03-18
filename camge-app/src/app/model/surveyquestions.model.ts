import { Question } from './question.model'

export class SurveyQuestions{

    public questions: Question[];

    public finalAnswer: String;

    constructor(questions: Question[], finalAnswer: String) {
        this.questions = questions;
        this.finalAnswer = finalAnswer;

    }



}