import { Component, OnInit, Input  } from '@angular/core';
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  awarePersonSession = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '', "");

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private awarePersonSessionService: AwarePersonSessionService, private awarePersonService: AwarePersonService) {
  
  }
  

  ngOnInit(): void {
    
    this.getSessionObject();

    this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
            this.awarePersonSession = awarePersonSubscriber;
        }
        );
      }

  
  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }
  


  redirectToMyAccount(){
    this.awarePersonService.getAwarePerson(this.awarePersonSession);
        this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
          this.setSessionObject(awarePersonSubscriber);
        }
        );

/*
    this.getSessionObject();

    this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
            this.awarePersonSession = awarePersonSubscriber;
        }
        );
        */

    this.router.navigate(['/signIn'])

  }

  setSessionObject(aps: Awareperson ): void {
    if (aps != null){
      this.awarePersonSessionService.saveSession(aps, aps?.id ?? '');
    }
    
  }

  closeSession(): void{
    this.setSessionObject(new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  ""));
    this.awarePersonSessionService.clearSession();
    //window.location.href = 'http://localhost:4200/';
    window.location.href = 'https://camge.org/';
  }

}
