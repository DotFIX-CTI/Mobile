# DotFix App

Aplicativo mobile (Expo/React Native) do sistema DotFix CTI.

## Configuração da API

Toda a comunicação com o backend passa por **um único lugar**:

`src/service/config.ts`

```ts
// 👉 COLE AQUI A URL DA SUA API 👈
export const API_URL = "";
```

Exemplos:

- Emulador Android: `http://10.0.2.2:5058`
- Celular físico: `http://192.168.0.10:5058` (IP da máquina que roda a API)
- Produção: `https://minha-api.com`

O app completa automaticamente o prefixo `/api/` e o esquema `http://` quando
necessário. Se `API_URL` ficar vazia, ele tenta descobrir o host do Expo
automaticamente (útil apenas em desenvolvimento).

> Depois de alterar a URL, reinicie o Expo (`npx expo start --clear`).

### Login não conecta?

1. Confirme que a API está rodando (`dotnet run` em `API/DotFixAPI`) e que
   `http://SEU_IP:5058/swagger` abre no navegador do computador.
2. No celular físico, use o **IP da máquina** (não `localhost`) e mantenha os
   dois na mesma rede Wi-Fi.
3. No emulador Android, use `http://10.0.2.2:5058`.
4. O app mostra a URL usada na mensagem de erro de rede — confira se está
   correta.

### Endpoints de recuperação de senha

A API atual **não possui** endpoints de envio/validação de código de
recuperação. Por isso, a tela de código funciona como demonstração e a troca de
senha usa o endpoint autenticado `PATCH Funcionario/senha/{id}`. Quando o
backend expuser esses endpoints, basta ajustar `src/app/esqueciminhasenha` e
`src/app/codigorecuperarsenha`.

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
