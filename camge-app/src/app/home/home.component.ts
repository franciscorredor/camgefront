import { Component, OnInit } from '@angular/core';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { DomSanitizer } from '@angular/platform-browser';
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  srcUrl: any;

  isMobile = false;

  pageIndex = 'default';
  awarePersonSession = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  "");

  constructor(private sanitizer: DomSanitizer, private responsive: BreakpointObserver, private awarePersonSessionService: AwarePersonSessionService,
    private translate: TranslateService){

      var strVideo_1 = this.translate.instant('video_1');;
      console.log("strVideo_1|",strVideo_1,"|"); // true or false
      this.srcUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/VhW8F2o1350');
      this.srcUrl = this.sanitizer.bypassSecurityTrustResourceUrl(strVideo_1==='video_1'?'https://www.youtube.com/embed/VhW8F2o1350':strVideo_1);
      
    // check if the current viewport is a handset (mobile device)
    const isHandset = this.responsive.isMatched(Breakpoints.Handset);
    console.log("isHandset",isHandset); // true or false

    // subscribe to changes in the viewport orientation
    this.responsive.observe([
      '(orientation: portrait)',
      '(orientation: landscape)'
    ]).subscribe(result => {
      console.log("result.matches [constructor]",result.matches); // true or false
      console.log("result.breakpoints [costructor]",result.breakpoints); // an object with the media queries and their matching state
      console.log("result.breakpoints [costructor], landscape ",result.breakpoints["(orientation: landscape)"])
      this.isMobile = result.breakpoints["landscape"];

      if (!result.breakpoints["(orientation: landscape)"]) {
        this.pageIndex = 'mobile'
      }else{
        this.pageIndex = 'default'
      }

  

      


    });

    

    

  }


  ngOnInit() {
    


    console.log("this.isMobile", this.isMobile)

    /*
  
    this.responsive.observe(Breakpoints.HandsetLandscape)
      .subscribe(result => {
        console.log("result.matches", result.matches); // true or false
        console.log("result.breakpoints", result.breakpoints); // an object with the media queries and their matching state
      

        if (!result.breakpoints["(orientation: landscape)"]) {
          this.pageIndex = 'mobile'
        }else{
          this.pageIndex = 'default'
        }

        const breakpoints = result.breakpoints;

        if (breakpoints[Breakpoints.TabletPortrait]) {
          this.pageIndex = 'default';
        }
        else if (breakpoints[Breakpoints.HandsetLandscape]) {
          this.pageIndex = 'mobile'
        }else{
          this.pageIndex = 'default'
        }

        

  });*/
    
  this.getSessionObject();

  
  }

  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }

}
