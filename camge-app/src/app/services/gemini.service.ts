import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { throwError, Observable, Subject } from 'rxjs';
import { SurveyQuestions } from '../model/surveyquestions.model';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {

  private myObservableSurveyQuestions: Subject<any> = new Subject<any>();

  //static URL_String : string = 'http://localhost:8080';
  static URL_String : string = 'https://srv440451.hstgr.cloud';
  

  constructor(private http: HttpClient) {

  }

  /*
   * get the array of Questions
   */
  getSurveyQuestions(surveyQuestions: SurveyQuestions): void {
    this.http.get(GeminiService.URL_String+'/questionsPersonalityPlus')
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(surveyQuestionsSubscriber => {
          // Emit the user object to subscribers
          this.myObservableSurveyQuestions.next(surveyQuestionsSubscriber);
        });
  }


  sendSurveyAnswers(surveyQuestions: SurveyQuestions): void {
  this.http.post(GeminiService.URL_String+'/sendSurveyAnswers', surveyQuestions)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(surveyQuestionsSubscriber => {
          // Emit the user object to subscribers
          this.myObservableSurveyQuestions.next(surveyQuestionsSubscriber);
        });

  }



  subscribeToSurveyQuestions(): Observable<any> {
    return this.myObservableSurveyQuestions.asObservable();
  }


}
