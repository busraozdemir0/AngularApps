import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideClientHydration(), provideHttpClient(withFetch()),

    // interceptor yapısı için
    // provideHttpClient(
    //   withInterceptors([authInterceptor])
    // ),

    importProvidersFrom(FormsModule),
    importProvidersFrom(ReactiveFormsModule),
    importProvidersFrom(BrowserAnimationsModule),
    importProvidersFrom(
      ToastrModule.forRoot({
        positionClass: "toast-bottom-right",
        preventDuplicates: true, // Aynı bildirimin tekrar tekrar gösterilmesini engeller
        closeButton: true, // Kapatma butonu ekler
        timeOut: 3000 // Otomatik kapanma süresi (milisaniye)
      })
    ),
  ]
};
