import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { routes } from './app.routes';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { environment } from '../environments/environment.development';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideSpinnerConfig } from 'ngx-spinner';
import { FIREBASE_OPTIONS} from '@angular/fire/compat';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes),
  provideAnimations(), //required animations providers
  provideHttpClient(), // required for CloudinaryService (file uploads)
  provideToastr({
    preventDuplicates:true
  }),
  provideSpinnerConfig({type: 'ball-scale-multiple'}),
  importProvidersFrom([
    provideFirebaseApp(()=> initializeApp(environment.firebase) ),
    provideFirestore(()=> getFirestore())
  ]),
  { provide:FIREBASE_OPTIONS, useValue: environment.firebase }
 ]
};
