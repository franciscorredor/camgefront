import { Component, OnInit } from '@angular/core';
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';

@Component({
  selector: 'app-motivation',
  templateUrl: './motivation.component.html',
  styleUrls: ['./motivation.component.scss']
})
export class MotivationComponent  implements OnInit {

  awarePersonSession = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  "");

  constructor(private awarePersonSessionService: AwarePersonSessionService) {
  
  }
  

  ngOnInit(): void {
    this.getSessionObject();
  }

  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }
}
