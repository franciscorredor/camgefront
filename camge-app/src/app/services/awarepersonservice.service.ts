import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Awareperson } from '../model/awareperson.model';
import { Contactus } from '../model/contactus.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { throwError, Observable, Subject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';



@Injectable()
export class AwarePersonService {
  private myObservableAwarePerson: Subject<any> = new Subject<any>();

  static URL_String : string = 'https://srv440451.hstgr.cloud';
  //static URL_String : string = 'http://localhost:8080';


  constructor(private http: HttpClient) {

  }

  addContactUsMessage(contactus: Contactus): void {
    console.log("contactus ---> ", contactus)
    this.http.post(AwarePersonService.URL_String+'/contactus', contactus)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          //this.myObservableAwarePerson.next(awarePersonSubscriber);
        });

   

      console.log("end")
  }

  addAwarePerson(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/awarePerson', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          this.myObservableAwarePerson.next(awarePersonSubscriber);
        });
  }


  /*
   * Store responses
   */
  /*
   IMPORTANT: WHEN implement add:
   //Guardar informacion en la BD y en la sesion para saber en que seccion esta la persona
   this.awarePersonService.awarePersonPersonality(awarePersonSubscriber)
   //El sistema guarda la session con estos atributos
   this.setSessionObject(awarePersonSubscriber);
   */
  awarePersonPersonality(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/awarePersonPersonality', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          //let responseDataTmp = new Awareperson(new Array<Personalityanswers>, '', '', '', '', '', false, "");
          //responseDataTmp = responseData;

          let person = responseData as Awareperson;

          /*
           Al guardar tenemos la informacion del usuario, por tal razón 
           seteamos en blanco la data
           */
          // (Awareperson)responseData; --> Como convertir este responseData object a la entidad Awareperson
          if (person != null && awareperson != null && awareperson.claveword !=null){
            person.claveword = awareperson.claveword = '';
          }
          
          return person;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          this.myObservableAwarePerson.next(awarePersonSubscriber);
        });
  }

  /*
   * Store  pay for personality PLUS service 
   */
  awarePersonPersonalityPay(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/awarePersonPersonalityPay', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          this.myObservableAwarePerson.next(awarePersonSubscriber);
        });
  }


  awarePersonValid(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/awarePersonValid', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map( responseData  => {
          return responseData;
          //resolve(responseData);
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          this.myObservableAwarePerson.next(awarePersonSubscriber);
        });
  }

  /*
   * get the array of answers
   */
  getAwarePerson(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/getAwarePerson', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        }),
        map(responseData => {
          return responseData;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          this.myObservableAwarePerson.next(awarePersonSubscriber);
        });
  }

  /*
   * setWantTrain
   */
  setWantTrain(awareperson: Awareperson): void {
    this.http.post(AwarePersonService.URL_String+'/setWantTrain', awareperson)
      .pipe(
        catchError(error => {
          // Handle the error here or throw it
          throw error;
        })
        ,
        map(responseData => {
          return responseData;
        })).subscribe(awarePersonSubscriber => {
          // Emit the user object to subscribers
          //this.myObservableAwarePerson.next(awarePersonSubscriber);
        }
        );
  }

  subscribeToAwarePerson(): Observable<any> {
    return this.myObservableAwarePerson.asObservable();
  }


  isValidLink(key: String, mail: string): Observable<any> {

  const url = URL+'/items/'+key+'/'+mail; 

  return this.http.get(url);
  }

}