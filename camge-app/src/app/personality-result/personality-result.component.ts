import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-personality-result',
  templateUrl: './personality-result.component.html',
  styleUrls: ['./personality-result.component.scss']
})
export class PersonalityResultComponent implements OnInit {
  awarePersonSession = new Awareperson(new Array<Personalityanswers>, '', '', '', '', '',  "");

  showPopularSanguine  = false;
  showPowerfulCholeric = false;
  showPerfectMelancholy = false;
  showPeacefulPhlegmatic = false;


  constructor(private location: Location, private awarePersonSessionService: AwarePersonSessionService, private fb: FormBuilder, private awarePersonService: AwarePersonService, private router: Router, private activatedRoute: ActivatedRoute) {
    this.awareperson = new Awareperson(new Array<Personalityanswers>, "", "", "", "", "",  "");
  }


  contador = {
    //Strengths
    a: 0, //Popular Sanguine
    b: 0, //Powerful Choleric
    c: 0, //Perfect Melancholy
    d: 0, //Peaceful Phlegmatic
    //Weaknesses
    e: 0, //Popular Sanguine
    f: 0, //Powerful Choleric
    g: 0, //Perfect Melancholy
    h: 0, //Peaceful Phlegmatic
  };

  answerControlPopularSanguine: FormControl = new FormControl(false);
  answerControlPerfectMelancholy: FormControl = new FormControl(false);
  answerControlPowerfulCholeric: FormControl = new FormControl(false);
  answerControlPeacefulPhlegmatic: FormControl = new FormControl(false);
  awareperson = new Awareperson(new Array<Personalityanswers>, '', '', '', '', '',  "");

  popularSanguine = 0;
  powerfulCholeric = 0;
  perfectMelancholy = 0;
  peacefulPhlegmatic = 0;
  greatest = 0;

  formResponse = new FormGroup({
    answerControlPopularSanguine: new FormControl(false),
    answerControlPerfectMelancholy: new FormControl(false),
    answerControlPowerfulCholeric: new FormControl(false),
    answerControlPeacefulPhlegmatic: new FormControl(false),

  });



  ngOnInit(): void {
    this.getSessionObject();
    this.contador = history.state.data;
    if (this.contador != null || this.contador != undefined) {
      this.popularSanguine += (this.contador.a != null && this.contador.a != undefined) ? this.contador.a : 0;
      this.popularSanguine += (this.contador.e != null && this.contador.e != undefined) ? this.contador.e : 0;
      this.powerfulCholeric += (this.contador.b != null && this.contador.b != undefined) ? this.contador.b : 0;
      this.powerfulCholeric += (this.contador.f != null && this.contador.f != undefined) ? this.contador.f : 0;
      this.perfectMelancholy += (this.contador.c != null && this.contador.c != undefined) ? this.contador.c : 0;
      this.perfectMelancholy += (this.contador.g != null && this.contador.g != undefined) ? this.contador.g : 0;
      this.peacefulPhlegmatic += (this.contador.d != null && this.contador.d != undefined) ? this.contador.d : 0;
      this.peacefulPhlegmatic += (this.contador.h != null && this.contador.h != undefined) ? this.contador.h : 0;

      this.greatest = Math.max(this.popularSanguine, this.powerfulCholeric, this.perfectMelancholy, this.peacefulPhlegmatic);

      if (this.greatest === this.popularSanguine){
        this.showPopularSanguine=true;
      }else
      if (this.greatest === this.powerfulCholeric){
        this.showPowerfulCholeric=true;
      }else
      if (this.greatest === this.perfectMelancholy){
        this.showPerfectMelancholy=true;
      }else
      if (this.greatest === this.peacefulPhlegmatic){
        this.showPeacefulPhlegmatic=true;
      }

    }

  }

  onSubmit() {

  }

  deseaEntrenamiento() {

    if (this.answerControlPopularSanguine.value || this.answerControlPerfectMelancholy.value || this.answerControlPowerfulCholeric.value || this.answerControlPeacefulPhlegmatic.value) {
      this.awarePersonSession.wantTrain = true;
    } else {
      this.awarePersonSession.wantTrain = false;
    }
    this.setSessionObject(this.awarePersonSession);
    this.awarePersonService.setWantTrain(this.awarePersonSession);

  }

  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }

  setSessionObject(aps: Awareperson ): void {
    if (aps != null){
      this.awarePersonSessionService.saveSession(aps, aps?.id ?? '');
    }
    
  }





}

