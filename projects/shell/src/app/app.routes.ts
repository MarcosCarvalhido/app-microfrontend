import type { Type } from '@angular/core';
import type { Routes } from '@angular/router';

import type { NativeFederationResult } from '@angular-architects/native-federation';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';


// Tratamento de erros
function mostrarErro(erro: unknown) {

  console.error(
    'Falha ao carregar o microfrontend',
    erro
  );

  return NotFound;
}

// Configuração das rotas
export function criarRotas(
  nf: NativeFederationResult
): Routes {

  return [

    {
      path: '',
      component: Home,
      title: 'Início'
    },

    {
      path: 'clientes',
      title: 'Clientes',

      loadComponent: () => nf
        .loadRemoteModule<{ Clientes: Type<unknown> }>(
          'mfe-clientes',
          './Clientes'
        )
        .then(m => m.Clientes)
        .catch(mostrarErro)
    },

    {
      path: 'produtos',
      title: 'Produtos',

      loadComponent: () => nf
        .loadRemoteModule<{ Produtos: Type<unknown> }>(
          'mfe-produtos',
          './Produtos'
        )
        .then(m => m.Produtos)
        .catch(mostrarErro)
    },

    {
      path: '**',
      redirectTo: ''
    }

  ];
}