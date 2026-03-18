import { Component, OnInit } from '@angular/core';
import {TranslateService} from "@ngx-translate/core";



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {
  
  constructor(private translate: TranslateService) {
    translate.addLangs(['fr', 'es', 'en', 'klingon']);
    //translate.setDefaultLang('en');
    //translate.addLangs('en');
    translate.use('en');
    //translate.use(navigator.language);

  }

  //https://www.digitalocean.com/community/tutorials/angular-ngx-translate
 
  ngOninit(){

  


  }

  

}
