import { Component, OnInit } from '@angular/core';
import { SurveyQuestions } from '../../app/model/surveyquestions.model';
import { Question } from '../../app/model/question.model';
import { GeminiService } from '../../app/services/gemini.service';

@Component({
  selector: 'app-answer-ai',
  templateUrl: './answer-ai.component.html',
  styleUrls: ['./answer-ai.component.scss']
})
export class AnswerAiComponent implements OnInit {

  loading = true;

  surveyQuestionsTO = new SurveyQuestions(new Array<Question>, "");

  constructor(private geminiService: GeminiService) {

  }


  ngOnInit(): void {
    this.geminiService.subscribeToSurveyQuestions()
      .subscribe(surveyQuestionsSubscriber => {
        this.loading = false;
        this.surveyQuestionsTO = surveyQuestionsSubscriber;
      }
      );

  }
}
