import { bootstrapApplication } from '@angular/platform-browser';
import type { NativeFederationResult } from
  '@angular-architects/native-federation';

import { App } from './app/app';
import { appConfig } from './app/app.config';

// Inicializando a aplicação Angular
export function bootstrap(nf: NativeFederationResult) {

  return bootstrapApplication(App, appConfig(nf));

}