import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient, HttpClientModule, withInterceptors } from '@angular/common/http';
import { Chart, registerables } from 'chart.js';
import { importProvidersFrom } from '@angular/core';
import { AuthInterceptor } from './app/auth/auth.interceptor';
Chart.register(...registerables);


bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([AuthInterceptor])
    )
  ]
});
