import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { interval, take } from 'rxjs';

import { Awareperson } from '../../app/model/awareperson.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import {TranslateService} from "@ngx-translate/core";


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {

  passwordForm: FormGroup;
  errorMessage: string = '';


  constructor(private awarePersonSessionService: AwarePersonSessionService, private fb: FormBuilder, 
    private awarePersonService: AwarePersonService, private router: Router, private activatedRoute: ActivatedRoute,
    private translate: TranslateService) {
    this.passwordForm = this.fb.group({
         _email: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.passwordForm.valid) {
        this.errorMessage = this.translate.instant('title40');
    }
  }


}
