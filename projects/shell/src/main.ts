import { initFederation } from
  '@angular-architects/native-federation';

async function iniciar() {

  // Inicializando os microfrontends
  const nf = await initFederation(
    'federation.manifest.json',
    {
      hostRemoteEntry: {
        url: './remoteEntry.json'
      }
    }
  );

  // Carregando a aplicação Angular
  const { bootstrap } = await import('./bootstrap');

  await bootstrap(nf);
}

// Executando a inicialização
iniciar().catch(erro => {

  console.error('Erro ao iniciar o Shell', erro);

  const raiz = document.querySelector('app-root');

  if (raiz) {
    raiz.textContent = 'Não foi possível iniciar o sistema.';
  }
});