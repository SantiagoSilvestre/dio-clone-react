# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Principais alterações

Resumo das mudanças recentes no repositório e instruções rápidas para teste local:

- Correção de import com diferença de maiúsculas/minúsculas
	- Arquivo: `src/index.js`
	- Problema: import estava usando `./pages/App` enquanto a pasta real era `src/Pages` (diferença apenas de casing). Em ambientes com checagem sensível ao caso (TypeScript/IDE) isso causa erro.
	- Como testar: garanta que o import em `src/index.js` aponte para `./Pages/App` ou renomeie a pasta para `pages` via git para forçar alteração de casing.

- Validação e proteção contra leitura de propriedades indefinidas
	- Arquivo: `src/pages/login/index.jsx`
	- Problema: leitura direta de `errors.email.message` e `errors.password.message` causava `TypeError` quando `errors` não possuía a propriedade correspondente.
	- Alteração: usar optional chaining (`errors.email?.message`) para evitar exceções durante render.
	- Como testar: executar `npm start`, abrir a página de login e inspecionar console/DevTools ao submeter o formulário vazio.

- Correção de chamada à API e tratamento de erros
	- Arquivo: `src/pages/login/index.jsx` e `src/services/api.js` (verificar `baseURL`)
	- Problema: requisição retornando 404 por endpoint incorreto / parâmetros mal formados (ex: `FormData.password` ao invés de `formData.password`, ou nomes de campos diferentes entre front e backend).
	- Alteração: usar `await api.get('users', { params: { email: formData.email, senha: formData.password } })` e propagar corretamente `formData` (case-sensitive). Tratar erros com `error.response?.data` para mostrar mensagens do backend.
	- Como testar: com o backend (json-server ou API real) rodando, submeter login válido e checar Network tab para URL construída; se usar json-server, confirme rota `GET /users` com query params.

- Pequenas melhorias de UX
	- Uso de `react-hook-form` com `yup` para validação e `mode: 'onChange'` para feedback imediato.

Como testar tudo localmente

1. Instale dependências: `npm install`
2. Inicie o servidor de desenvolvimento: `npm start`
3. Caso haja um backend em `db.json` utilize `json-server --watch db.json --port 3001` (ou o comando que preferir) e ajuste `src/services/api.js` para apontar `baseURL` para `http://localhost:3001/`.
4. Abra `http://localhost:3000` e navegue até a página de login (`/login`). Teste cenários: campos vazios, credenciais inválidas, credenciais válidas.

Observações

- Se você renomear pastas apenas alterando o casing no Windows, é recomendado usar `git mv` com um nome temporário para forçar a alteração no histórico Git.
- Se algo ainda falhar, abra o DevTools → Network e Console para inspecionar a URL da requisição e mensagens de erro retornadas pelo servidor.

