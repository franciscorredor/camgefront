import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { interval, take } from 'rxjs';
import { OnInit } from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {MatIconRegistry, MatIconModule} from '@angular/material/icon';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { Awareperson } from '../../app/model/awareperson.model';
import { Personalityanswers } from '../../app/model/personalityanswers.model';
import { AwarePersonService } from '../../app/services/awarepersonservice.service';
import { AwarePersonSessionService } from '../../app/aware-person-session.service';
import { Location } from '@angular/common';
import {TranslateService} from "@ngx-translate/core";


const EYE_ICON =
`
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M15 12c0 1.654-1.346 3-3 3s-3-1.346-3-3 1.346-3 3-3 3 1.346 3 3zm9-.449s-4.252 8.449-11.985 8.449c-7.18 0-12.015-8.449-12.015-8.449s4.446-7.551 12.015-7.551c7.694 0 11.985 7.551 11.985 7.551zm-7 .449c0-2.757-2.243-5-5-5s-5 2.243-5 5 2.243 5 5 5 5-2.243 5-5z"/></svg>
`;

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements OnInit{


  loading: boolean = false;
  datePipe = new DatePipe('en-US');

  awarePersonSession = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  "");

  signInForm: FormGroup;
  showPassword: FormControl = new FormControl(false);
  passwordType: string = 'password';
  errorMessage: string = '';
  awareperson = new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  "");

  
  constructor(public dialog: MatDialog, private location: Location, private awarePersonSessionService: AwarePersonSessionService,  
              private fb: FormBuilder, private awarePersonService: AwarePersonService, private router: Router, private activatedRoute: ActivatedRoute, 
              iconRegistry: MatIconRegistry, sanitizer: DomSanitizer, private translate: TranslateService) {
    this.awareperson = new Awareperson(new Array<Personalityanswers>,"", "", "", "", "",  "");
    this.signInForm = this.fb.group({
      _password: ['', Validators.required],
      _email: ['', Validators.required],
    });
        // Note that we provide the icon here as a string literal here due to a limitation in
    // Stackblitz. If you want to provide the icon from a URL, you can use:
    // `iconRegistry.addSvgIcon('thumbs-up', sanitizer.bypassSecurityTrustResourceUrl('icon.svg'));`
    iconRegistry.addSvgIconLiteral('eye', sanitizer.bypassSecurityTrustHtml(EYE_ICON));
  }

  cleanMessage(){
    this.errorMessage = '';
  }

  demoVersion(){
    this.router.navigate(['/demo']);
  }

  payVersion(){
    this.router.navigate(['/onlinesecurepay']);
  }


  ngOnInit(): void {
    this.loading = false;
    this.getSessionObject();

    

  }

  onSubmit() {
    this.loading = true;
    this.errorMessage = "";
    if (this.signInForm.valid) {
      this.awareperson.email = this.signInForm.value._email ?? "";
      this.awareperson.claveword = this.signInForm.value._password ?? "";
      this.awarePersonService.awarePersonValid(this.awareperson);

      this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
          if (awarePersonSubscriber == null || awarePersonSubscriber?.id?.value === '' ) {
            this.loading = false;
            this.errorMessage = this.translate.instant('title69');
          }else{
            this.loading = false;
            this.awarePersonSession = awarePersonSubscriber;
          }
        }
        );

        /*
        setTimeout(() => {
          // Your code here will execute after a 5 second delay
          console.log("wait 5 seconds");
        }, 5000);
        */


        this.awarePersonService.getAwarePerson(this.awarePersonSession);
        this.awarePersonService.subscribeToAwarePerson()
        .subscribe(awarePersonSubscriber => {
          this.setSessionObject(awarePersonSubscriber);
        }
        );



    }
    this.loading = false;
  }



  togglePasswordType() {
    this.passwordType = this.passwordType === 'password' ? 'text' : 'password';
  }


  setSessionObject(aps: Awareperson ): void {
    if (aps != null){
      this.awarePersonSessionService.saveSession(aps, aps?.id ?? '');
    }
    
  }

  getSessionObject(): void {
    this.awarePersonSession = this.awarePersonSessionService.getSessionAwarePersonObjectId();
  }

  isServicePayed(): boolean{
    let isServicePay = false;

    isServicePay = this.awarePersonSession.payPalIsDone;

    return isServicePay;

  }

  closeSession(): void{
    this.setSessionObject(new Awareperson(new Array<Personalityanswers>,'', '', '', '', '',  ""));
    this.awarePersonSessionService.clearSession();
    //window.location.href = 'http://localhost:4200/';
    window.location.href = 'https://camge.org/';
  }

  getResultPersonalityPlus(a: number, b: number , c: number , d: number , e: number , f: number , g: number, h: number ) : string {
    let perfil: string = "";

    let popularSanguine     = 0;
    let powerfulCholeric    = 0;
    let perfectMelancholy   = 0;
    let peacefulPhlegmatic  = 0;
    let greatest            = 0;

    popularSanguine    += (a != null && a != undefined )?a:0;
    popularSanguine    += (e != null && e != undefined )?e:0;
    powerfulCholeric   += (b != null && b != undefined )?b:0;
    powerfulCholeric   += (f != null && f != undefined )?f:0;
    perfectMelancholy  += (c != null && c != undefined )?c:0; 
    perfectMelancholy  += (g != null && g != undefined )?g:0;
    peacefulPhlegmatic += (d != null && d != undefined )?d:0;
    peacefulPhlegmatic += (h != null && h != undefined )?h:0;
  
    greatest = Math.max(popularSanguine, powerfulCholeric, perfectMelancholy, peacefulPhlegmatic);

    if (greatest == popularSanguine){
      perfil =  this.translate.instant('showPopularSanguine_h');//"ADN Popular";
    } else
    if (greatest == powerfulCholeric){
      perfil = this.translate.instant('showPowerfulCholeric_h');//"Colerico poderoso";
    } else
    if (greatest == perfectMelancholy){
      perfil = this.translate.instant('showPerfectMelancholy_h');//"Melancolico perfecto";
    } else
    if (greatest == peacefulPhlegmatic){
      perfil = this.translate.instant('showPeacefulPhlegmatic_h');//"Calmado y pacifico";
    }

    
    return perfil;
  }

  openDialog(perfil: string){
    //let dialogRef = this.dialog.open(DialogContentWhite);

    if (perfil === this.translate.instant('showPopularSanguine_h')){
      //dialogRef = 
      this.dialog.open(DialogContentAdnPopular);
    } else
    if (perfil === this.translate.instant('showPowerfulCholeric_h')){
      //dialogRef = 
      this.dialog.open(DialogContentColericoPoderoso);
    } else
    if (perfil === this.translate.instant('showPerfectMelancholy_h')){
      //dialogRef = 
      this.dialog.open(DialogContentMelancolicoPerfecto);
    } else
    if (perfil === this.translate.instant('showPeacefulPhlegmatic_h')){
      //dialogRef = 
      this.dialog.open(DialogContentCalmadoPacifico);
    }
    
    /*
    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
    */
  }
  
}

@Component({
  selector: 'dialog-content-white',
  template: ``,
  standalone: true,
  imports: [MatDialogModule],
})
export class DialogContentWhite {}


@Component({
  selector: 'dialog-content-adn-popular',
  template: `
  <mat-dialog-content class="mat-typography">
  <h1>{{ showPopularSanguine_h }}</h1>
      <p>{{ showPopularSanguine_p1 }}</p>
      <p>{{ showPopularSanguine_p2 }}</p>
      <p>{{ showPopularSanguine_p3 }}</p>
      <p>{{ showPopularSanguine_p4 }}</p>
      <p>{{ showPopularSanguine_p5 }}</p>
      <p>{{ showPopularSanguine_p6 }}</p>
                        
  </mat-dialog-content>
  <mat-dialog-actions align="end">
  <button mat-button mat-dialog-close>{{ title68 }}</button>
  </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule],
})
export class DialogContentAdnPopular {

  constructor(private translate: TranslateService) {
  }

  showPopularSanguine_h = this.translate.instant('showPopularSanguine_h');
  showPopularSanguine_p1 = this.translate.instant('showPopularSanguine_p1');
  showPopularSanguine_p2 = this.translate.instant('showPopularSanguine_p2');
  showPopularSanguine_p3 = this.translate.instant('showPopularSanguine_p3');
  showPopularSanguine_p4 = this.translate.instant('showPopularSanguine_p4');
  showPopularSanguine_p5 = this.translate.instant('showPopularSanguine_p5');
  showPopularSanguine_p6 = this.translate.instant('showPopularSanguine_p6');
  title68 = this.translate.instant('title68');

}

@Component({
  selector: 'dialog-content-colerico-poderosos',
  template: `
  <mat-dialog-content class="mat-typography">
  <h1>{{ showPowerfulCholeric_h }}</h1>
                        <p>{{ showPowerfulCholeric_p1 }}</p>
                        <p>{{ showPowerfulCholeric_p2 }}</p>
                        <p>{{ showPowerfulCholeric_p3 }}</p>
                        <p>{{ showPowerfulCholeric_p4 }}</p>
                        <p>{{ showPowerfulCholeric_p5 }}</p>
  </mat-dialog-content>
  <mat-dialog-actions align="end">
  <button mat-button mat-dialog-close>{{ title68 }}</button>
  </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule],
})
export class DialogContentColericoPoderoso{
  constructor(private translate: TranslateService) {
  }

  showPowerfulCholeric_h = this.translate.instant('showPowerfulCholeric_h');
  showPowerfulCholeric_p1 = this.translate.instant('showPowerfulCholeric_p1');
  showPowerfulCholeric_p2 = this.translate.instant('showPowerfulCholeric_p2');
  showPowerfulCholeric_p3 = this.translate.instant('showPowerfulCholeric_p3');
  showPowerfulCholeric_p4 = this.translate.instant('showPowerfulCholeric_p4');
  showPowerfulCholeric_p5 = this.translate.instant('showPowerfulCholeric_p5');
  title68 = this.translate.instant('title68');

}

@Component({
  selector: 'dialog-content-Melancolico-Perfecto',
  template: `
  <mat-dialog-content class="mat-typography">
  <h1>{{ showPerfectMelancholy_h }}</h1>
                        <p>{{ showPerfectMelancholy_p1 }}</p>
                        <p>{{ showPerfectMelancholy_p2 }}</p>
                        <p>{{ showPerfectMelancholy_p3 }}</p>
                        <p>{{ showPerfectMelancholy_p4 }}</p>
                        <p>{{ showPerfectMelancholy_p5 }}</p>
                        <p>{{ showPerfectMelancholy_p6 }}</p>
  </mat-dialog-content>
  <mat-dialog-actions align="end">
  <button mat-button mat-dialog-close>{{ title68 }}</button>
  </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule],
})
export class DialogContentMelancolicoPerfecto{

  constructor(private translate: TranslateService) {
  }

  showPerfectMelancholy_h = this.translate.instant('showPerfectMelancholy_h');
  showPerfectMelancholy_p1 = this.translate.instant('showPerfectMelancholy_p1');
  showPerfectMelancholy_p2 = this.translate.instant('showPerfectMelancholy_p2');
  showPerfectMelancholy_p3 = this.translate.instant('showPerfectMelancholy_p3');
  showPerfectMelancholy_p4 = this.translate.instant('showPerfectMelancholy_p4');
  showPerfectMelancholy_p5 = this.translate.instant('showPerfectMelancholy_p5');
  showPerfectMelancholy_p6 = this.translate.instant('showPerfectMelancholy_p6');
  title68 = this.translate.instant('title68');

}

@Component({
  selector: 'dialog-content-Calmado-Pacifico',
  template: `
  <mat-dialog-content class="mat-typography">
  <h1>{{ showPeacefulPhlegmatic_h }}</h1>
                        <p>{{ showPeacefulPhlegmatic_p1 }}</p>
                        <p>{{ showPeacefulPhlegmatic_p2 }}</p>
                        <p>{{ showPeacefulPhlegmatic_p3 }}</p>
                        <p>{{ showPeacefulPhlegmatic_p4 }}</p>
  </mat-dialog-content>
  <mat-dialog-actions align="end">
  <button mat-button mat-dialog-close>{{ title68 }}</button>
  </mat-dialog-actions>
  `,
  standalone: true,
  imports: [MatDialogModule],
})
export class DialogContentCalmadoPacifico{
  constructor(private translate: TranslateService) {
  }

  showPeacefulPhlegmatic_h = this.translate.instant('showPeacefulPhlegmatic_h');
  showPeacefulPhlegmatic_p1 = this.translate.instant('showPeacefulPhlegmatic_p1');
  showPeacefulPhlegmatic_p2 = this.translate.instant('showPeacefulPhlegmatic_p2');
  showPeacefulPhlegmatic_p3 = this.translate.instant('showPeacefulPhlegmatic_p3');
  showPeacefulPhlegmatic_p4 = this.translate.instant('showPeacefulPhlegmatic_p4');
  title68 = this.translate.instant('title68');

}

