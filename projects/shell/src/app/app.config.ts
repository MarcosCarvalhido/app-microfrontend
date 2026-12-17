import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import type { NativeFederationResult } from
  '@angular-architects/native-federation';

import { criarRotas } from './app.routes';

export function appConfig(
  nf: NativeFederationResult
): ApplicationConfig {

  return {
    providers: [

      provideBrowserGlobalErrorListeners(),

      provideRouter(criarRotas(nf))

    ]
  };
}