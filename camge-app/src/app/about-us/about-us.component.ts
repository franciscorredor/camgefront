import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent {

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {

  }


  redirecionar(){
    this.router.navigate(['/myAccount']);
  }

}
