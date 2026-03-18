import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AbstractControl, ValidatorFn, FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-recovery-key',
  templateUrl: './recovery-key.component.html',
  styleUrls: ['./recovery-key.component.scss']
})
//'/recoveryKey?id=123&key=John%20Doe'.
/*
 * http://localhost:4200/recoveryKey?id=123321&key=John%20Doe%27.aaqq
 */
export class RecoveryKeyComponent  implements OnInit {
  id: string = "";
  key: string = "";

  passwordForm: FormGroup;
  errorMessage: string = '';


  constructor(private awarePersonSessionService: AwarePersonSessionService, private fb: FormBuilder, 
    private awarePersonService: AwarePersonService, private router: Router, private route: ActivatedRoute) {
    this.passwordForm = this.fb.group({
      _password: ['', [Validators.required, PasswordStrengthValidator()]],
    });
  }

  onSubmit() {
    if (this.passwordForm.valid) {
        this.router.navigate(['/signIn']);

    }
  }
  
  //constructor(private router: Router, private route: ActivatedRoute, private awarePersonService: AwarePersonService) {}
  
  ngOnInit(): void {
 
    this.route.queryParams.subscribe((queryParams) => {
      this.id = queryParams['id'];
      this.key = queryParams['key'];
      // Perform operations based on the URL parameters
      //consultar servicio encargargado de validar el link del correo

      this.awarePersonService.isValidLink(this.id, this.key)
      .subscribe(
        isValidLink => {
          // Perform actions with the user object
          
        },
        
      );


    });
    
  }

}


export function PasswordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const password = control.value;
    const strongPasswordRegex = /(?=.*[a-z])(?=.*[0-9])(?=.{4,})/

    if (!strongPasswordRegex.test(password)) {
      return { 'passwordStrength': true };
    }
    return null;
  };
}

