import { Component, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';

import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { DomSanitizer } from '@angular/platform-browser';
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-camge-access',
  templateUrl: './camge-access.component.html',
  styleUrls: ['./camge-access.component.scss']
})
export class CamgeAccessComponent {

  awarePersonSession = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '', "");

  loading: boolean = false;
  passwordForm: FormGroup;
  showPassword: FormControl = new FormControl(false);
  passwordType: string = 'password';
  errorMessage: string = '';
  awareperson = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '', "");
  srcUrl: any;

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    event.preventDefault();
  }

  constructor(private sanitizer: DomSanitizer, private awarePersonSessionService: AwarePersonSessionService, private fb: FormBuilder, 
    private awarePersonService: AwarePersonService, private router: Router, private activatedRoute: ActivatedRoute,
    private translate: TranslateService) {
    this.srcUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.translate.instant('video_2'));
    this.awareperson = new Awareperson(new Array<Personalityanswers>,"", "", "", "", "", "");
    this.passwordForm = this.fb.group({
      _password: ['', [Validators.required, PasswordStrengthValidator()]],
      _password2: ['', Validators.required],
      _email: ['', [Validators.required, EmailValidator()]],
      _email2: ['', Validators.required],
    });
  }

  cleanMessage(){
    this.errorMessage = '';
  }

  ngOnInit(): void {
    this.loading = false;
    this.getSessionObject();
   
  }

  onSubmit() {
    this.loading = true;
    if (this.passwordForm.valid) {
      this.awareperson.email = this.passwordForm.value._email ?? "";
      this.awareperson.claveword = this.passwordForm.value._password ?? "";

      this.awarePersonService.addAwarePerson(this.awareperson)

      
      this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
          if (awarePersonSubscriber != null){
          // Perform actions with the user object
          if (this.awarePersonSession != null && this.awarePersonSession.answers != null && this.awarePersonSession.answers.at(0) != null 
              && this.awarePersonSession.answers.at(0)?.finishQuestions && awarePersonSubscriber.id != ''){
                awarePersonSubscriber.answers.splice(0,1,this.awarePersonSession.answers.at(0));
                let contador =  {
                  //Strengths
                  a: 0, //Popular Sanguine
                  b: 0, //Powerful Choleric
                  c: 0, //Perfect Melancholy
                  d: 0, //Peaceful Phegmatic
                  //Weaknesses
                  e: 0, //Popular Sanguine
                  f: 0, //Powerful Choleric
                  g: 0, //Perfect Melancholy
                  h: 0, //Peaceful Phegmatic
                };

                contador.a = this.awarePersonSession.answers.at(0)?.a ?? 0;
                contador.b = this.awarePersonSession.answers.at(0)?.b ?? 0;
                contador.c = this.awarePersonSession.answers.at(0)?.c ?? 0;
                contador.d = this.awarePersonSession.answers.at(0)?.d ?? 0;

                contador.e = this.awarePersonSession.answers.at(0)?.e ?? 0;
                contador.f = this.awarePersonSession.answers.at(0)?.f ?? 0;
                contador.g = this.awarePersonSession.answers.at(0)?.g ?? 0;
                contador.h = this.awarePersonSession.answers.at(0)?.h ?? 0;

                //Guardar informacion en la BD y en la sesion para saber en que seccion esta la persona
                if (awarePersonSubscriber.payPalIsDone){
                  this.awarePersonService.awarePersonPersonality(awarePersonSubscriber)
                }
                this.setSessionObject(awarePersonSubscriber);
                this.loading = false;
                this.router.navigate(['/personalityResult'], {state: {data:contador}});
              }else if (awarePersonSubscriber != null && awarePersonSubscriber.messageError == null && awarePersonSubscriber.id != '' && !awarePersonSubscriber.payPalIsDone ) {
            this.setSessionObject(awarePersonSubscriber);
            this.loading = false;
            this.router.navigate(['/signIn']);
          } else {
            this.loading = false;
            this.errorMessage = awarePersonSubscriber?.messageError?? "";
          }
        }
        },);
        

    }
    this.loading = false;
  }

  togglePasswordType() {
    this.passwordType = this.passwordType === 'password' ? 'text' : 'password';
  }

  setSessionObject(aps: Awareperson ): void {
    //this.awarePersonSessionService.setSessionAwarePersonObject(aps);
    this.awarePersonSessionService.saveSession(aps, aps.id ?? '');
  }


  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }


}

export function PasswordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const password = control.value;
    const strongPasswordRegex = /(?=.*[a-z])(?=.*[0-9])(?=.{4,})/

    if (!strongPasswordRegex.test(password)) {
      return { 'passwordStrength': true };
    }
    return null;
  };
}

export function EmailValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const email = control.value;
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}/

    if (!emailRegex.test(email)) {
      return { 'emailSrength': true };
    }
    return null;
  };
}


