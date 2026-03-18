import { Injectable } from '@angular/core';
import { TranslateService, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  constructor(private translate: TranslateService, private http: HttpClient) {
    this.translate.setDefaultLang('en'); // Set default language

    this.translate.use('en'); // Use English initially (or preferred default)

    // Load translations asynchronously
    this.loadTranslations();
  }

  //https://www.devbyseb.com/article/step-by-step-guide-setting-up-ngx-translate-for-i18n-translations-in-angular
  loadTranslations() {
    const translations = this.http.get(`assets/i18n/en.json`);
    this.translate.setTranslation('en', translations);
    /*
    const translationLoader = new TranslateHttpLoader(this.http);
    this.translate.addTranslationItems('en', translations_en); // Add English translations
    this.translate.addTranslationItems('fr', translations_fr); // Add French translations
    this.translate.addTranslationItems('es', translations_es); // Add Spanish translations
    this.translate.setLoader(translationLoader);
    */
    
    //https://www.codeandweb.com/babeledit/tutorials/how-to-translate-your-angular-app-with-ngx-translate
  }
}
