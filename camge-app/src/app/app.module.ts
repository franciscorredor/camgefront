import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';

import { AwarePersonService } from '../app/services/awarepersonservice.service';
import { PersonalityResultComponent } from './personality-result/personality-result.component';
import { PersonalityQuestionsComponent } from './personality-questions/personality-questions.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatRadioModule}  from '@angular/material/radio';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatIconRegistry, MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { MotivationComponent } from './motivation/motivation.component';
import { CamgeAccessComponent } from './camge-access/camge-access.component';
import { SignInComponent } from './sign-in/sign-in.component'
//import { StorageServiceModule } from 'ngx-webstorage-service';
//import {NgxWebstorageModule} from 'ngx-webstorage-service';
import { LocalStorageService, NgxWebstorageModule } from 'ngx-webstorage';
import { AwarePersonSessionService } from './aware-person-session.service';
import { RecoveryKeyComponent } from './recovery-key/recovery-key.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { FooterComponent } from './footer/footer.component';
import { PaypalcamgeComponent } from './paypalcamge/paypalcamge.component';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { PruebapaypalComponent } from './pruebapaypal/pruebapaypal.component';
import { LayoutModule } from '@angular/cdk/layout';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ContactusComponent } from './contactus/contactus.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { DemoversionComponent } from './demoversion/demoversion.component';

// import ngx-translate and the http loader
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import { QuestionsAiComponent } from './questions-ai/questions-ai.component';
import { GlobalLoadingIndicatorComponent } from './global-loading-indicator/global-loading-indicator.component';
import { AnswerAiComponent } from './answer-ai/answer-ai.component';






const appRoutes: Routes = [
  {path: 'personalityResult', component: PersonalityResultComponent},
  {path: 'question', component: PersonalityQuestionsComponent},
  {path: '', component: HomeComponent},
  {path: 'motivation', component: MotivationComponent},
  {path: 'myAccount', component: CamgeAccessComponent},
  {path: 'signIn', component: SignInComponent},
  {path: 'recoveryKey', component: RecoveryKeyComponent},
  {path: 'forgetPwd', component: ForgotPasswordComponent},
  {path: 'onlinesecurepay', component: PaypalcamgeComponent},
  {path: '_', component: AppComponent},
  {path: 'testPayPal', component: PruebapaypalComponent},
  {path: 'contactus', component: ContactusComponent},
  {path: 'aboutus', component: AboutUsComponent},
  {path: 'demo', component: DemoversionComponent},
  {path: 'aiQuestion', component: QuestionsAiComponent},
  {path: 'globalLoadingIndicator', component: GlobalLoadingIndicatorComponent},
  {path: 'aiAnswer', component: AnswerAiComponent},

  { path: '**', component: HomeComponent }
]

@NgModule({
  declarations: [
    AppComponent,
    PersonalityResultComponent,
    PersonalityQuestionsComponent,
    HeaderComponent,
    HomeComponent,
    MotivationComponent,
    CamgeAccessComponent,
    SignInComponent,
    RecoveryKeyComponent,
    ForgotPasswordComponent,
    FooterComponent,
    PaypalcamgeComponent,
    PruebapaypalComponent,
    ContactusComponent,
    AboutUsComponent,
    DemoversionComponent,
    QuestionsAiComponent,
    GlobalLoadingIndicatorComponent,
    AnswerAiComponent,
    
  ],
  /*
  exports: [
    FormatDatePipePipe,
    DatePipe,
    CommonModule
  ],
  */
  imports: [
    BrowserModule,
    RouterModule.forRoot(appRoutes, {useHash:true}),
    //RouterModule.forRoot(appRoutes),
    ReactiveFormsModule,
    HttpClientModule,
    NoopAnimationsModule,
    MatSlideToggleModule,
    MatGridListModule,
    MatRadioModule,
    MatProgressBarModule,
    MatFormFieldModule, 
    MatInputModule, 
    MatIconModule,
    MatButtonModule, 
    MatDialogModule,
    NgxWebstorageModule.forRoot(),
    LayoutModule,
    MatProgressSpinnerModule,
    // ngx-translate and the loader module
    //https://github.com/ngx-translate/core
    //TranslateModule.forRoot()
    
    TranslateModule.forRoot({
      loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
      }
                          })
    
    /*
      TranslateModule.forRoot({
                            loader: {
                                provide: TranslateLoader,
                                useFactory: (createTranslateLoader),
                                deps: [HttpClient]
                            }
                        })
                        */
     /*TranslateModule.forRoot({
                          defaultLanguage: 'en'
                      })   */  
    
  ],
  providers: [AwarePersonService, 
  ],
  bootstrap: [AppComponent]
})
export class AppModule { 



}


export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

