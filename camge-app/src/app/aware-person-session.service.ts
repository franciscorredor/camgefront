import { Injectable } from '@angular/core';
import { Awareperson } from './model/awareperson.model';
import { Personalityanswers } from './model/personalityanswers.model';
import { LocalStorageService } from 'ngx-webstorage';



@Injectable({
  providedIn: 'root'
})
export class AwarePersonSessionService {

  /*
  new Array<Personalityanswers>
   */
  public globalVariablePersonalityAnswers = new Array<Personalityanswers> ; //: any;

  private readonly SESSION_KEY = 'sessionAwarePersonObject_session'; // Key for the session data in local storage

  private readonly SESSION_KEY_ID = 'sessionAwarePersonObject_session_ID'; // Key for the session data in local storage

  private sessionAwarePersonObject = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  "");

  constructor(private localStorage: LocalStorageService) { }
  


  getSessionAwarePersonObjectId(): Awareperson {
    
    let id = this.localStorage.retrieve(this.SESSION_KEY_ID)
    this.sessionAwarePersonObject = this.localStorage.retrieve(this.SESSION_KEY+id);

    return this.sessionAwarePersonObject;
  }

  

  saveSession(sessionData: Awareperson, id: String): void {
    this.localStorage.store(this.SESSION_KEY_ID, sessionData.id);
    this.localStorage.store(this.SESSION_KEY+id, sessionData);
  }


  clearSession(): void {
    this.localStorage.clear(this.SESSION_KEY+"*");
    this.localStorage.clear(this.SESSION_KEY_ID+"*");
    this.localStorage.clear
    this.clearSession;
  }

  
}
