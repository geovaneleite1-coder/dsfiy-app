# DSfiy - Desktop Vinyl Music Player

## Como rodar e gerar o executável (.exe / .AppImage)

1. Certifique-se de ter o **Node.js** instalado no computador.
2. Abra o terminal dentro da pasta `dsfiy-app` e instale as dependências:
   ```bash
   npm install
   ```
3. Para abrir o aplicativo diretamente:
   ```bash
   npm start
   ```
   Não abra `index.html` diretamente no navegador: a interface depende da API `window.api`, exposta pelo preload do Electron.
4. Para gerar o instalador final na pasta `dist/` (.exe no Windows ou .AppImage no Linux):
   ```bash
   npm run build
   ```
