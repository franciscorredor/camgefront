import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';


@Component({
  selector: 'app-personality-questions',
  templateUrl: './personality-questions.component.html',
  styleUrls: ['./personality-questions.component.scss'],

})
export class PersonalityQuestionsComponent {
  awarePersonSession = new Awareperson(new Array<Personalityanswers>, '', '', '', '', '',  "");


  readonly totalQuestions: number = 40;

  contador = {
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
  pageIndex = 'one';

  percentage = 0;


  title = 'camge-app';
  form = new FormGroup({

    sq1: new FormControl(''),
    sq2: new FormControl(''),
    sq3: new FormControl(''),
    sq4: new FormControl(''),
    sq5: new FormControl(''),
    sq6: new FormControl(''),
    sq7: new FormControl(''),
    sq8: new FormControl(''),
    sq9: new FormControl(''),
    sq10: new FormControl(''),
    sq11: new FormControl(''),
    sq12: new FormControl(''),
    sq13: new FormControl(''),
    sq14: new FormControl(''),
    sq15: new FormControl(''),
    sq16: new FormControl(''),
    sq17: new FormControl(''),
    sq18: new FormControl(''),
    sq19: new FormControl(''),
    sq20: new FormControl(''),
    wq1: new FormControl(''),
    wq2: new FormControl(''),
    wq3: new FormControl(''),
    wq4: new FormControl(''),
    wq5: new FormControl(''),
    wq6: new FormControl(''),
    wq7: new FormControl(''),
    wq8: new FormControl(''),
    wq9: new FormControl(''),
    wq10: new FormControl(''),
    wq11: new FormControl(''),
    wq12: new FormControl(''),
    wq13: new FormControl(''),
    wq14: new FormControl(''),
    wq15: new FormControl(''),
    wq16: new FormControl(''),
    wq17: new FormControl(''),
    wq18: new FormControl(''),
    wq19: new FormControl(''),
    wq20: new FormControl(''),
  });



  ngOnInit() {

    this.getSessionObject();

    this.form = this.fb.group({

      sq1: ['', Validators.required],
      sq2: ['', Validators.required],
      sq3: ['', Validators.required],
      sq4: ['', Validators.required],
      sq5: ['', Validators.required],
      sq6: ['', Validators.required],
      sq7: ['', Validators.required],
      sq8: ['', Validators.required],
      sq9: ['', Validators.required],
      sq10: ['', Validators.required],
      sq11: ['', Validators.required],
      sq12: ['', Validators.required],
      sq13: ['', Validators.required],
      sq14: ['', Validators.required],
      sq15: ['', Validators.required],
      sq16: ['', Validators.required],
      sq17: ['', Validators.required],
      sq18: ['', Validators.required],
      sq19: ['', Validators.required],
      sq20: ['', Validators.required],
      wq1: ['', Validators.required],
      wq2: ['', Validators.required],
      wq3: ['', Validators.required],
      wq4: ['', Validators.required],
      wq5: ['', Validators.required],
      wq6: ['', Validators.required],
      wq7: ['', Validators.required],
      wq8: ['', Validators.required],
      wq9: ['', Validators.required],
      wq10: ['', Validators.required],
      wq11: ['', Validators.required],
      wq12: ['', Validators.required],
      wq13: ['', Validators.required],
      wq14: ['', Validators.required],
      wq15: ['', Validators.required],
      wq16: ['', Validators.required],

      wq17: ['', Validators.required],
      wq18: ['', Validators.required],
      wq19: ['', Validators.required],
      wq20: ['', Validators.required],
    });
  }

  constructor(private awarePersonSessionService: AwarePersonSessionService, private fb: FormBuilder, private awarePersonService: AwarePersonService, private router: Router, private activatedRoute: ActivatedRoute) {
  }

  onSubmit() {    
    

   if (this.form.valid) {

      let pa1: Personalityanswers = new Personalityanswers();
      pa1.sq1 = this.form.value.sq1 ?? "";
      pa1.sq2 = this.form.value.sq2 ?? "";
      pa1.sq3 = this.form.value.sq3 ?? "";
      pa1.sq4 = this.form.value.sq4 ?? "";
      pa1.sq5 = this.form.value.sq5 ?? "";
      pa1.sq6 = this.form.value.sq6 ?? "";
      pa1.sq7 = this.form.value.sq7 ?? "";
      pa1.sq8 = this.form.value.sq8 ?? "";
      pa1.sq9 = this.form.value.sq9 ?? "";
      pa1.sq10 = this.form.value.sq10 ?? "";
      pa1.sq11 = this.form.value.sq11 ?? "";
      pa1.sq12 = this.form.value.sq12 ?? "";
      pa1.sq13 = this.form.value.sq13 ?? "";
      pa1.sq14 = this.form.value.sq14 ?? "";
      pa1.sq15 = this.form.value.sq15 ?? "";
      pa1.sq16 = this.form.value.sq16 ?? "";
      pa1.sq17 = this.form.value.sq17 ?? "";
      pa1.sq18 = this.form.value.sq18 ?? "";
      pa1.sq19 = this.form.value.sq19 ?? "";
      pa1.sq20 = this.form.value.sq20 ?? "";

      pa1.wq1 = this.form.value.wq1 ?? "";
      pa1.wq2 = this.form.value.wq2 ?? "";
      pa1.wq3 = this.form.value.wq3 ?? "";
      pa1.wq4 = this.form.value.wq4 ?? "";
      pa1.wq5 = this.form.value.wq5 ?? "";
      pa1.wq6 = this.form.value.wq6 ?? "";
      pa1.wq7 = this.form.value.wq7 ?? "";
      pa1.wq8 = this.form.value.wq8 ?? "";
      pa1.wq9 = this.form.value.wq9 ?? "";
      pa1.wq10 = this.form.value.wq10 ?? "";
      pa1.wq11 = this.form.value.wq11 ?? "";
      pa1.wq12 = this.form.value.wq12 ?? "";
      pa1.wq13 = this.form.value.wq13 ?? "";
      pa1.wq14 = this.form.value.wq14 ?? "";
      pa1.wq15 = this.form.value.wq15 ?? "";
      pa1.wq16 = this.form.value.wq16 ?? "";
      pa1.wq17 = this.form.value.wq17 ?? "";
      pa1.wq18 = this.form.value.wq18 ?? "";
      pa1.wq19 = this.form.value.wq19 ?? "";
      pa1.wq20 = this.form.value.wq20 ?? "";

      this.contador = this.getResultsAwarePerson(this.form);
      pa1.a = this.contador.a ?? 0;
      pa1.b = this.contador.b ?? 0;
      pa1.c = this.contador.c ?? 0;
      pa1.d = this.contador.d ?? 0;

      pa1.e = this.contador.e ?? 0;
      pa1.f = this.contador.f ?? 0;
      pa1.g = this.contador.g ?? 0;
      pa1.h = this.contador.h ?? 0;

      pa1.finishQuestions = true;

      if (this.awarePersonSession.answers != null){
        this.awarePersonSession.answers.splice(0, 1, pa1);
      }else{
        this.awarePersonSession.answers = new Array<Personalityanswers>;
        this.awarePersonSession.answers.push(pa1);
      }
      

      //Guardar informacion en la BD y en la sesion para saber en que seccion esta la persona
      if (this.awarePersonSession.payPalIsDone){
        this.awarePersonService.awarePersonPersonality(this.awarePersonSession)
      }else{
        //Almacenar respuesta en variable temporal
        this.awarePersonSessionService.globalVariablePersonalityAnswers = this.awarePersonSession.answers;
      }
      this.setSessionObject(this.awarePersonSession);
      if (this.awarePersonSession != null &&  this.awarePersonSession.id != '' ) {
        /*
         * Check if the pay is Done
         */
        if (!this.awarePersonSession.payPalIsDone) {
          //Redirectyo to pay
          this.router.navigate(['/onlinesecurepay'])
        } else {
          
          this.router.navigate(['/personalityResult'], { state: { data: this.contador } });
        }
      } else {
        this.router.navigate(['/signIn'])
      }
      //Close   "else if (this.form.valid)" sentence
    }


  }

  checklimit(): boolean{
    let retornoTamano= false;  

    if (this.awarePersonSession.answers.length < 20){
      retornoTamano = true;
    }
    
    return retornoTamano


  }

  toOne() {
    this.pageIndex = 'one';
    this.percentage = (1 / this.totalQuestions) * 100;
  }

  toTwo() {
    this.pageIndex = 'two';
    this.percentage = (2 / this.totalQuestions) * 100;
  }

  toThree() {
    this.pageIndex = 'three';
    this.percentage = (3 / this.totalQuestions) * 100;
  }

  toFour() {
    this.pageIndex = 'four';
    this.percentage = (4 / this.totalQuestions) * 100;
  }

  toFive() {
    this.pageIndex = 'five';
    this.percentage = (5 / this.totalQuestions) * 100;
  }

  toSix() {
    this.pageIndex = 'six';
    this.percentage = (6 / this.totalQuestions) * 100;
  }

  toSeven() {
    this.pageIndex = 'seven';
    this.percentage = (7 / this.totalQuestions) * 100;
  }

  toEight() {
    this.pageIndex = 'eight';
    this.percentage = (8 / this.totalQuestions) * 100;
  }

  toNine() {
    this.pageIndex = 'nine';
    this.percentage = (9 / this.totalQuestions) * 100;
  }

  toTen() {
    this.pageIndex = 'ten';
    this.percentage = (10 / this.totalQuestions) * 100;
  }

  toEleven() {
    this.pageIndex = 'eleven';
    this.percentage = (11 / this.totalQuestions) * 100;
  }

  toTwelve() {
    this.pageIndex = 'twelve';
    this.percentage = (12 / this.totalQuestions) * 100;
  }

  toThirteen() {
    this.pageIndex = 'thirteen';
    this.percentage = (13 / this.totalQuestions) * 100;
  }

  toFourteen() {
    this.pageIndex = 'fourteen';
    this.percentage = (14 / this.totalQuestions) * 100;
  }

  toFifteen() {
    this.pageIndex = 'fifteen';
    this.percentage = (15 / this.totalQuestions) * 100;
  }

  toSixteen() {
    this.pageIndex = 'sixteen';
    this.percentage = (16 / this.totalQuestions) * 100;
  }

  toSeventeen() {
    this.pageIndex = 'seventeen';
    this.percentage = (17 / this.totalQuestions) * 100;
  }

  toEighteen() {
    this.pageIndex = 'eighteen';
    this.percentage = (18 / this.totalQuestions) * 100;
  }

  toNineteen() {
    this.pageIndex = 'nineteen';
    this.percentage = (19 / this.totalQuestions) * 100;
  }

  toTwenty() {
    this.pageIndex = 'twenty';
    this.percentage = (20 / this.totalQuestions) * 100;
  }

  toTwentyOne() {
    this.pageIndex = 'twentyone';
    this.percentage = (21 / this.totalQuestions) * 100;
  }

  toTwentyTwo() {
    this.pageIndex = 'twentytwo';
    this.percentage = (22 / this.totalQuestions) * 100;
  }

  toTwentyThree() {
    this.pageIndex = 'twentythree';
    this.percentage = (23 / this.totalQuestions) * 100;
  }

  toTwentyFour() {
    this.pageIndex = 'twentyfour';
    this.percentage = (24 / this.totalQuestions) * 100;
  }

  toTwentyFive() {
    this.pageIndex = 'twentyfive';
    this.percentage = (25 / this.totalQuestions) * 100;
  }

  toTwentySix() {
    this.pageIndex = 'twentysix';
    this.percentage = (26 / this.totalQuestions) * 100;
  }

  toTwentySeven() {
    this.pageIndex = 'twentyseven';
    this.percentage = (27 / this.totalQuestions) * 100;
  }

  toTwentyEight() {
    this.pageIndex = 'twentyeight';
    this.percentage = (28 / this.totalQuestions) * 100;
  }

  toTwentyNine() {
    this.pageIndex = 'twentynine';
    this.percentage = (29 / this.totalQuestions) * 100;
  }

  toThirty() {
    this.pageIndex = 'thirty';
    this.percentage = (30 / this.totalQuestions) * 100;
  }

  toThirtyOne() {
    this.pageIndex = 'thirtyone';
    this.percentage = (31 / this.totalQuestions) * 100;
  }

  toThirtyTwo() {
    this.pageIndex = 'thirtytwo';
    this.percentage = (32 / this.totalQuestions) * 100;
  }

  toThirtyThree() {
    this.pageIndex = 'thirtythree';
    this.percentage = (33 / this.totalQuestions) * 100;
  }

  toThirtyFour() {
    this.pageIndex = 'thirtyfour';
    this.percentage = (34 / this.totalQuestions) * 100;
  }

  toThirtyFive() {
    this.pageIndex = 'thirtyfive';
    this.percentage = (35 / this.totalQuestions) * 100;
  }

  toThirtySix() {
    this.pageIndex = 'thirtysix';
    this.percentage = (36 / this.totalQuestions) * 100;
  }

  toThirtySeven() {
    this.pageIndex = 'thirtyseven';
    this.percentage = (37 / this.totalQuestions) * 100;
  }

  toThirtyEight() {
    this.pageIndex = 'thirtyeight';
    this.percentage = (38 / this.totalQuestions) * 100;
  }

  toThirtyNine() {
    this.pageIndex = 'thirtynine';
    this.percentage = (39 / this.totalQuestions) * 100;
  }

  toForty() {
    this.pageIndex = 'forty';
    this.percentage = (40 / this.totalQuestions) * 100;
  }




  //create function to return an array of objects called getResultsAwarePerson that recive a variable of type FormGroup and return an array of objects
  getResultsAwarePerson(form: FormGroup) {
    const formValues = form.value;
    let results = {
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

    //sq1
    if (this.form.value.sq1 == 'a') {
      results.b++;
    }
    if (this.form.value.sq1 == 'b') {
      results.d++;
    }
    if (this.form.value.sq1 == 'c') {
      results.a++;
    }
    if (this.form.value.sq1 == 'd') {
      results.c++;
    }
    //sq2
    if (this.form.value.sq2 == 'a') {
      results.a++;
    }
    if (this.form.value.sq2 == 'b') {
      results.b++;
    }
    if (this.form.value.sq2 == 'c') {
      results.c++;
    }
    if (this.form.value.sq2 == 'd') {
      results.d++;
    }
    //sq3
    if (this.form.value.sq3 == 'a') {
      results.c++;
    }
    if (this.form.value.sq3 == 'b') {
      results.a++;
    }
    if (this.form.value.sq3 == 'c') {
      results.b++;
    }
    if (this.form.value.sq3 == 'd') {
      results.d++;
    }
    //sq4
    if (this.form.value.sq4 == 'a') {
      results.c++;
    }
    if (this.form.value.sq4 == 'b') {
      results.d++;
    }
    if (this.form.value.sq4 == 'c') {
      results.b++;
    }
    if (this.form.value.sq4 == 'd') {
      results.a++;
    }
    //sq5
    if (this.form.value.sq5 == 'a') {
      results.a++;
    }
    if (this.form.value.sq5 == 'b') {
      results.c++;
    }
    if (this.form.value.sq5 == 'c') {
      results.d++;
    }
    if (this.form.value.sq5 == 'd') {
      results.b++;
    }
    //sq6
    if (this.form.value.sq6 == 'a') {
      results.d++;
    }
    if (this.form.value.sq6 == 'b') {
      results.c++;
    }
    if (this.form.value.sq6 == 'c') {
      results.b++;
    }
    if (this.form.value.sq6 == 'd') {
      results.a++;
    }
    //sq7
    if (this.form.value.sq7 == 'a') {
      results.c++;
    }
    if (this.form.value.sq7 == 'b') {
      results.d++;
    }
    if (this.form.value.sq7 == 'c') {
      results.b++;
    }
    if (this.form.value.sq7 == 'd') {
      results.a++;
    }
    //sq8
    if (this.form.value.sq8 == 'a') {
      results.b++;
    }
    if (this.form.value.sq8 == 'b') {
      results.a++;
    }
    if (this.form.value.sq8 == 'c') {
      results.c++;
    }
    if (this.form.value.sq8 == 'd') {
      results.d++;
    }
    //sq9
    if (this.form.value.sq9 == 'a') {
      results.c++;
    }
    if (this.form.value.sq9 == 'b') {
      results.d++;
    }
    if (this.form.value.sq9 == 'c') {
      results.b++;
    }
    if (this.form.value.sq9 == 'd') {
      results.a++;
    }
    //sq10
    if (this.form.value.sq10 == 'a') {
      results.d++;
    }
    if (this.form.value.sq10 == 'b') {
      results.c++;
    }
    if (this.form.value.sq10 == 'c') {
      results.a++;
    }
    if (this.form.value.sq10 == 'd') {
      results.b++;
    }
    //sq11
    if (this.form.value.sq11 == 'a') {
      results.b++;
    }
    if (this.form.value.sq11 == 'b') {
      results.a++;
    }
    if (this.form.value.sq11 == 'c') {
      results.d++;
    }
    if (this.form.value.sq11 == 'd') {
      results.c++;
    }
    //sq12
    if (this.form.value.sq12 == 'a') {
      results.a++;
    }
    if (this.form.value.sq12 == 'b') {
      results.d++;
    }
    if (this.form.value.sq12 == 'c') {
      results.c++;
    }
    if (this.form.value.sq12 == 'd') {
      results.b++;
    }
    //sq13
    if (this.form.value.sq13 == 'a') {
      results.c++;
    }
    if (this.form.value.sq13 == 'b') {
      results.b++;
    }
    if (this.form.value.sq13 == 'c') {
      results.d++;
    }
    if (this.form.value.sq13 == 'd') {
      results.a++;
    }
    //sq14
    if (this.form.value.sq14 == 'a') {
      results.a++;
    }
    if (this.form.value.sq14 == 'b') {
      results.b++;
    }
    if (this.form.value.sq14 == 'c') {
      results.d++;
    }
    if (this.form.value.sq14 == 'd') {
      results.c++;
    }
    //sq15
    if (this.form.value.sq15 == 'a') {
      results.d++;
    }
    if (this.form.value.sq15 == 'b') {
      results.c++;
    }
    if (this.form.value.sq15 == 'c') {
      results.b++;
    }
    if (this.form.value.sq15 == 'd') {
      results.a++;
    }
    //sq16
    if (this.form.value.sq16 == 'a') {
      results.c++;
    }
    if (this.form.value.sq16 == 'b') {
      results.b++;
    }
    if (this.form.value.sq16 == 'c') {
      results.a++;
    }
    if (this.form.value.sq16 == 'd') {
      results.d++;
    }
    //sq17
    if (this.form.value.sq17 == 'a') {
      results.d++;
    }
    if (this.form.value.sq17 == 'b') {
      results.c++;
    }
    if (this.form.value.sq17 == 'c') {
      results.b++;
    }
    if (this.form.value.sq17 == 'd') {
      results.a++;
    }
    //sq18
    if (this.form.value.sq18 == 'a') {
      results.d++;
    }
    if (this.form.value.sq18 == 'b') {
      results.b++;
    }
    if (this.form.value.sq18 == 'c') {
      results.c++;
    }
    if (this.form.value.sq18 == 'd') {
      results.a++;
    }
    //sq19
    if (this.form.value.sq19 == 'a') {
      results.c++;
    }
    if (this.form.value.sq19 == 'b') {
      results.d++;
    }
    if (this.form.value.sq19 == 'c') {
      results.b++;
    }
    if (this.form.value.sq19 == 'd') {
      results.a++;
    }
    //sq20
    if (this.form.value.sq20 == 'a') {
      results.a++;
    }
    if (this.form.value.sq20 == 'b') {
      results.b++;
    }
    if (this.form.value.sq20 == 'c') {
      results.c++;
    }
    if (this.form.value.sq20 == 'd') {
      results.d++;
    }
    //wq1
    if (this.form.value.wq1 == 'a') {
      results.h++;
    }
    if (this.form.value.wq1 == 'b') {
      results.g++
    }
    if (this.form.value.wq1 == 'c') {
      results.e++
    }
    if (this.form.value.wq1 == 'd') {
      results.f++
    }
    //wq2
    if (this.form.value.wq2 == 'a') {
      results.e++;
    }
    if (this.form.value.wq2 == 'b') {
      results.f++
    }
    if (this.form.value.wq2 == 'c') {
      results.h++
    }
    if (this.form.value.wq2 == 'd') {
      results.g++
    }
    //wq3
    if (this.form.value.wq3 == 'a') {
      results.h++;
    }
    if (this.form.value.wq3 == 'b') {
      results.g++
    }
    if (this.form.value.wq3 == 'c') {
      results.f++
    }
    if (this.form.value.wq3 == 'd') {
      results.e++
    }
    //wq4
    if (this.form.value.wq4 == 'a') {
      results.g++;
    }
    if (this.form.value.wq4 == 'b') {
      results.h++
    }
    if (this.form.value.wq4 == 'c') {
      results.e++
    }
    if (this.form.value.wq4 == 'd') {
      results.f++
    }
    //wq5
    if (this.form.value.wq5 == 'a') {
      results.f++;
    }
    if (this.form.value.wq5 == 'b') {
      results.g++
    }
    if (this.form.value.wq5 == 'c') {
      results.h++
    }
    if (this.form.value.wq5 == 'd') {
      results.e++
    }
    //wq6
    if (this.form.value.wq6 == 'a') {
      results.g++;
    }
    if (this.form.value.wq6 == 'b') {
      results.h++
    }
    if (this.form.value.wq6 == 'c') {
      results.e++
    }
    if (this.form.value.wq6 == 'd') {
      results.f++
    }
    //wq7
    if (this.form.value.wq7 == 'a') {
      results.f++;
    }
    if (this.form.value.wq7 == 'b') {
      results.e++
    }
    if (this.form.value.wq7 == 'c') {
      results.g++
    }
    if (this.form.value.wq7 == 'd') {
      results.h++
    }
    //wq8
    if (this.form.value.wq8 == 'a') {
      results.h++;
    }
    if (this.form.value.wq8 == 'b') {
      results.g++
    }
    if (this.form.value.wq8 == 'c') {
      results.f++
    }
    if (this.form.value.wq8 == 'd') {
      results.e++
    }
    //wq9
    if (this.form.value.wq9 == 'a') {
      results.e++;
    }
    if (this.form.value.wq9 == 'b') {
      results.h++
    }
    if (this.form.value.wq9 == 'c') {
      results.f++
    }
    if (this.form.value.wq9 == 'd') {
      results.g++
    }
    //wq10
    if (this.form.value.wq10 == 'a') {
      results.e++;
    }
    if (this.form.value.wq10 == 'b') {
      results.g++
    }
    if (this.form.value.wq10 == 'c') {
      results.f++
    }
    if (this.form.value.wq10 == 'd') {
      results.h++
    }
    //wq11
    if (this.form.value.wq11 == 'a') {
      results.h++;
    }
    if (this.form.value.wq11 == 'b') {
      results.g++
    }
    if (this.form.value.wq11 == 'c') {
      results.f++
    }
    if (this.form.value.wq11 == 'd') {
      results.e++
    }
    //wq12
    if (this.form.value.wq12 == 'a') {
      results.g++;
    }
    if (this.form.value.wq12 == 'b') {
      results.f++
    }
    if (this.form.value.wq12 == 'c') {
      results.h++
    }
    if (this.form.value.wq12 == 'd') {
      results.e++
    }
    //wq13
    if (this.form.value.wq13 == 'a') {
      results.h++;
    }
    if (this.form.value.wq13 == 'b') {
      results.e++
    }
    if (this.form.value.wq13 == 'c') {
      results.f++
    }
    if (this.form.value.wq13 == 'd') {
      results.g++
    }
    //wq14
    if (this.form.value.wq14 == 'a') {
      results.e++;
    }
    if (this.form.value.wq14 == 'b') {
      results.g++
    }
    if (this.form.value.wq14 == 'c') {
      results.f++
    }
    if (this.form.value.wq14 == 'd') {
      results.h++
    }
    //wq15
    if (this.form.value.wq15 == 'a') {
      results.e++;
    }
    if (this.form.value.wq15 == 'b') {
      results.g++
    }
    if (this.form.value.wq15 == 'c') {
      results.h++
    }
    if (this.form.value.wq15 == 'd') {
      results.f++
    }
    //wq16
    if (this.form.value.wq16 == 'a') {
      results.h++;
    }
    if (this.form.value.wq16 == 'b') {
      results.f++
    }
    if (this.form.value.wq16 == 'c') {
      results.e++
    }
    if (this.form.value.wq16 == 'd') {
      results.g++
    }

    //wq17
    if (this.form.value.wq17 == 'a') {
      results.g++;
    }
    if (this.form.value.wq17 == 'b') {
      results.f++
    }
    if (this.form.value.wq17 == 'c') {
      results.h++
    }
    if (this.form.value.wq17 == 'd') {
      results.e++
    }
    //wq18
    if (this.form.value.wq18 == 'a') {
      results.h++;
    }
    if (this.form.value.wq18 == 'b') {
      results.g++
    }
    if (this.form.value.wq18 == 'c') {
      results.f++
    }
    if (this.form.value.wq18 == 'd') {
      results.e++
    }
    //wq19
    if (this.form.value.wq19 == 'a') {
      results.g++;
    }
    if (this.form.value.wq19 == 'b') {
      results.e++
    }
    if (this.form.value.wq19 == 'c') {
      results.h++
    }
    if (this.form.value.wq19 == 'd') {
      results.f++
    }
    //wq20
    if (this.form.value.wq20 == 'a') {
      results.h++;
    }
    if (this.form.value.wq20 == 'b') {
      results.g++
    }
    if (this.form.value.wq20 == 'c') {
      results.f++
    }
    if (this.form.value.wq20 == 'd') {
      results.e++
    }

    return results;
  }



  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }

  setSessionObject(aps: Awareperson): void {
    //this.awarePersonSessionService.setSessionAwarePersonObject(aps);
    this.awarePersonSessionService.saveSession(aps, aps.id ?? '');
  }


}


