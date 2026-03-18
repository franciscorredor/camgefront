import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Contactus } from '../../app/model/contactus.model';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.scss']
})
export class ContactusComponent implements OnInit{
  contactForm: FormGroup;
  contactus: Contactus;
  message: String = "";
  

  constructor(private formBuilder: FormBuilder,
    private router: Router, 
    private activatedRoute: ActivatedRoute,
    private awarePersonService: AwarePersonService,
    private translate: TranslateService) {
    this.contactus = new Contactus();
    this.contactForm = this.formBuilder.group({
      name: [],
      email: ['', [Validators.required, EmailValidator()]],
      message: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    /*
    this.contactForm = this.formBuilder.group({
      name: this.formBuilder.control(null),
      email: this.formBuilder.control(null),
      message: this.formBuilder.control(null)
    });
    */
    
  }

  cleanMessage(){
    this.message = '';
  }

  onSubmit(): void {
    this.contactus.name     = this.contactForm.value.name ?? "";
    this.contactus.email    = this.contactForm.value.email ?? "";
    this.contactus.message  = this.contactForm.value.message ?? "";
    this.awarePersonService.addContactUsMessage(this.contactus);
    this.message = this.translate.instant('title33');
    
  }
  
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
