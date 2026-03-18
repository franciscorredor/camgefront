import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-demoversion',
  templateUrl: './demoversion.component.html',
  styleUrls: ['./demoversion.component.scss']
})
export class DemoversionComponent {

  showPopularSanguine  = false;
  showPowerfulCholeric = false;
  showPerfectMelancholy = false;
  showPeacefulPhlegmatic = false;

  form = new FormGroup({
    wq17: new FormControl(''),
  });

  constructor( private fb: FormBuilder) {
  }

  ngOnInit() {

    this.form = this.fb.group({
      wq17: ['', Validators.required],
    });
  }


  onSubmit(){

    if (this.form.valid) {
    /*
    e: 0, //Popular Sanguine
    f: 0, //Powerful Choleric
    g: 0, //Perfect Melancholy
    h: 0, //Peaceful Phegmatic
    */


    //wq17
    if (this.form.value.wq17 == 'a') {
      //results.g++;
      this.showPopularSanguine  = false;
      this.showPowerfulCholeric = false;
      this.showPeacefulPhlegmatic = false;
      this.showPerfectMelancholy = true;
    }
    if (this.form.value.wq17 == 'b') {
      //results.f++
      this.showPopularSanguine  = false;
      this.showPerfectMelancholy = false;
      this.showPeacefulPhlegmatic = false;
      this.showPowerfulCholeric = true;
    }
    if (this.form.value.wq17 == 'c') {
      //results.h++
      this.showPopularSanguine  = false;
      this.showPowerfulCholeric = false;
      this.showPerfectMelancholy = false;
      this.showPeacefulPhlegmatic = true;
    }
    if (this.form.value.wq17 == 'd') {
      //results.e++
      this.showPowerfulCholeric = false;
      this.showPerfectMelancholy = false;
      this.showPeacefulPhlegmatic = false;
      this.showPopularSanguine = true;
    }



    }
  }

}
