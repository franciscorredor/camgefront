import { Component, OnInit, Input } from '@angular/core';
import { SurveyQuestions } from '../../app/model/surveyquestions.model';
import { Question } from '../../app/model/question.model';
import { GeminiService } from '../../app/services/gemini.service';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-questions-ai',
  templateUrl: './questions-ai.component.html',
  styleUrls: ['./questions-ai.component.scss']
})
export class QuestionsAiComponent implements OnInit {

  loading = true;

  surveyQuestionsTO = new SurveyQuestions(new Array<Question>, "");

  form = new FormGroup({

    sq1: new FormControl(''),
  });

  constructor(private router: Router, private activatedRoute: ActivatedRoute,
    private geminiService: GeminiService) {

  }

  printQuestions() {
    console.log(this.surveyQuestionsTO);

    this.geminiService.sendSurveyAnswers(this.surveyQuestionsTO);
    this.geminiService.subscribeToSurveyQuestions()
      .subscribe(surveyQuestionsSubscriber => {
        this.surveyQuestionsTO = surveyQuestionsSubscriber;
        console.log("1. this.surveyQuestionsTO", this.surveyQuestionsTO);
      }
      );

    console.log("2. this.surveyQuestionsTO", this.surveyQuestionsTO);
    this.router.navigate(['/aiAnswer'])


  }


  ngOnInit(): void {
    this.getQuestions();
    this.geminiService.subscribeToSurveyQuestions()
      .subscribe(surveyQuestionsSubscriber => {
        this.loading = false;
        this.surveyQuestionsTO = surveyQuestionsSubscriber;
      }
      );

  }







  getQuestions() {
    this.geminiService.getSurveyQuestions(this.surveyQuestionsTO);
    this.geminiService.subscribeToSurveyQuestions()
      .subscribe(surveyQuestionsSubscriber => {
        this.surveyQuestionsTO = surveyQuestionsSubscriber;
      }
      );

  }




}
