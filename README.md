# Studate: frontend

Frontend de [Studate](https://studateapp.blogspot.com/), la app para conocer a gente de tu propia
universidad. Es el proyecto del Grupo 3 de EA (María Cazorla, Diego Soledispa y Miguel Ángel
Quiroga).

En el Sprint 1 este repositorio era el backoffice en Angular. En el Sprint 2 se rehace en React y
pasa a ser un **monorepo**: un solo repositorio con la web, la app del móvil y el código que
comparten. El Angular completo se conserva en el tag `angular-sprint1`
(`git show angular-sprint1:README.md`).

Consume la API de [STUDUDATE---BACKEND](https://github.com/mariacazorla/STUDUDATE---BACKEND).

Las tareas del sprint y la bitácora están en [LOGS.md](LOGS.md); cómo trabajamos (ramas, commits y
comprobaciones), en [CONTRIBUTING.md](CONTRIBUTING.md). El tablero del sprint es el
[GitHub Project de Studate](https://github.com/users/mariacazorla/projects/2).

## Qué hay en cada carpeta

```
STUDATE---FRONTEND/
  package.json         npm workspaces: une las tres carpetas y tiene los comandos comunes
  apps/
    web/               React + Vite: la app del estudiante y el backoffice del admin
    movil/             Expo (React Native): la app del estudiante en el móvil
  packages/
    shared/            Lo que no se pinta: modelos, cliente HTTP con JWT, servicios de la API (también los de seguridad), el socket del chat, el tema y el test de contrato con la API
  mockups/             Mockups en HTML de las pantallas
```

La web y el móvil son dos frontends distintos, porque una página y una app nativa no se pintan
igual. Pero hablan con la misma API y tienen el mismo aspecto, así que todo lo que no es interfaz se
escribe una sola vez en `packages/shared` y las dos apps lo importan con
`import { ... } from '@studate/shared'`. Si la API cambia, se cambia en un solo sitio.

Cómo encaja todo (la web, el móvil, nginx, la API, socket.io y MongoDB) y el camino de una petición con
JWT está explicado, con su diagrama, en el README de
[STUDATE---DOCKER](https://github.com/mariacazorla/STUDATE---DOCKER#arquitectura).

## Stack tecnológico

| Tecnología | Dónde | Para qué se usa |
|---|---|---|
| [npm workspaces](https://docs.npmjs.com/cli/using-npm/workspaces) | raíz | Un solo `npm install` para todo y un solo `node_modules` |
| [React](https://react.dev/) 19 | web y móvil | Componentes y hooks |
| [TypeScript](https://www.typescriptlang.org/) 6 | todo | JavaScript con tipos |
| [Vite](https://vite.dev/) | web | Servidor de desarrollo y build |
| [React Router](https://reactrouter.com/) 7 | web | Rutas |
| [Nanostores](https://github.com/nanostores/nanostores) | web y shared | Estado global pequeño (la sesión) |
| [socket.io-client](https://socket.io/docs/v4/client-api/) | shared | El chat de los Dates en tiempo real, con el JWT en el handshake |
| [Expo](https://expo.dev/) SDK 58 + Expo Router | móvil | React Native 0.88 para Android e iOS (subido de SDK 57 el 25-11, porque Expo Go de la tienda ya es SDK 58) |
| [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/) | móvil | El refresh token en el almacén cifrado del teléfono |
| [Vitest](https://vitest.dev/) | web y shared | Tests |
| [Pact](https://docs.pact.io/) | shared | Tests de contrato con la API |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) y [Prettier](https://prettier.io/) | raíz | Linter y formato, con una sola configuración para todo |

La web parte del Seminario 8 de React y el móvil, del Seminario 8 de React Native, con su misma
forma de programar.

## Requisitos previos

- [Node.js](https://nodejs.org/) 24 LTS (mínimo 22.13, que es lo que pide Expo). Con `nvm`,
  `nvm use` lee la versión del fichero `.nvmrc`.
- El backend de Studate arrancado, con su MongoDB.
- Para el móvil: la app [Expo Go](https://expo.dev/go) en el teléfono, en la misma red que el ordenador.

## Cómo arrancarlo

Las dependencias se instalan **siempre desde la raíz**, nunca dentro de una app:

```
npm install
```

| Comando (desde la raíz) | Qué hace |
|---|---|
| `npm run dev:web` | Arranca la web en http://localhost:5173 |
| `npm run dev:movil` | Arranca Expo; el código QR se abre con Expo Go |
| `npm run lint` | Pasa el linter a todo el repositorio |
| `npm run typecheck` | Comprueba los tipos de cada carpeta |
| `npm test` | Pasa los tests de cada carpeta |
| `npm run build` | Compila la web para producción (`apps/web/dist`) |

Para añadir una dependencia a una sola carpeta se indica cuál: `npm install <paquete> --workspace @studate/web`.

## Tests de contrato con la API (Pact)

Los servicios de `packages/shared` son los que hablan con la API. El test de contrato
(`packages/shared/src/contract/studate-api.pact.test.ts`) escribe lo que esperan de ella, y el backend lo
verifica contra la API de verdad (card [H13](https://github.com/mariacazorla/STUDUDATE---BACKEND/issues/16)).
Como `shared` lo usan la web y el móvil, el contrato cubre los dos.

Se ejecuta con el resto de tests (`npm test`) y **no necesita el backend arrancado**: Pact levanta un
servidor falso que responde lo declarado, y el servicio real hace la petición contra él. Si el servicio pide
otra ruta, otras cabeceras u otro body, el test falla.

| Interacción | Qué fija |
|---|---|
| Login desde la web | 200 con `{ token, user }` y la cookie `refreshToken` con `HttpOnly` |
| Login desde el móvil (`X-Client: movil`) | 200 con `{ token, refreshToken, user }`; el refresh token se guarda en el almacén del móvil |
| Login con la contraseña mal | 401 con `{ message }`, que es lo que enseñan las pantallas |
| `GET /users/me` con el token | 200 con el usuario |

Solo se declara lo que el frontend usa, y con matchers: `like('...')` significa "un valor de este tipo", no
ese valor exacto. El backend puede añadir campos sin romper nada, pero no quitar ni cambiar estos.

### Qué genera

Si las 4 interacciones pasan, Pact escribe `packages/shared/pacts/studate-frontend-studate-api.json`, que no se
sube a git. Es un JSON que se puede leer: cada interacción con su petición y la respuesta que se espera. El
backend guarda una copia en su carpeta `pacts/` y la verifica. Cómo copiarla está en el README del backend,
en "Cuando el frontend cambia el contrato".

Pact añade las interacciones al fichero que ya existe. Si quitas o renombras una, borra antes la carpeta
`packages/shared/pacts/`.

### Comprobar que detecta un cambio del frontend

1. En `packages/shared/src/services/auth.service.ts`, dentro de `login()`, cambia `'/auth/login'` por `'/auth/signin'`.
2. Ejecuta solo el contrato: `npm test --workspace @studate/shared -- src/contract`. Los 3 tests de login salen
   en rojo, porque el servicio ya no hace la petición que declara el contrato; `GET /users/me` sigue en verde.
   (Con `npm test` a secas fallan también 3 tests unitarios de `authService`, que simulan la API con esa ruta.)
3. Deshaz el cambio (`git checkout packages/shared/src/services/auth.service.ts`).

### En la CI

- **"Lint, tipos, tests y build"** ejecuta el contrato con el resto de tests y sube el fichero generado como
  artefacto (`contrato-pact`, en la página del run).
- **"Contrato al día en el backend"** descarga la carpeta `pacts/` del backend, de la rama equivalente
  (`develop` con `develop`, `main` con `main`), y la compara con el contrato recién generado. Si no
  coinciden, sale en rojo, enseña la diferencia y avisa de que hay que copiarlo.
- La imagen de la web solo se publica si pasan los dos.

El repo del backend se lee de la variable `BACKEND_REPO` (Settings > Secrets and variables > Actions >
Variables). Si no existe, se usa `Dsoledispa/Minim2-Studate-Diego-Backend`.

## Una sola versión de React

React Native solo funciona con la versión exacta de React para la que está hecho (Expo SDK 58 usa
React 19.3.0), y dos copias de React en el mismo proyecto dan errores al ejecutar. Como en un monorepo
las dependencias se instalan juntas, la web usa esa misma versión, y el `package.json` de la raíz la
fija con `overrides`. Al subir de SDK de Expo se cambia en los tres sitios a la vez: `apps/web`,
`apps/movil` y los `overrides` de la raíz.

## Reglas del código

- `packages/shared` no pinta nada y no importa nada del navegador (`window`, `document`,
  `localStorage`) ni de Expo: lo que cambia de una plataforma a otra se lo pasa cada app desde fuera.
  El linter lo comprueba.
- El tema (colores, tipografías, radios, sombras y espacios) está en un solo fichero de
  `packages/shared`. La web lo convierte en variables CSS y tiene un CSS global; las pantallas solo
  maquetan y no definen colores ni tipografías propias. El móvil usa los mismos valores.
- Las pantallas nunca llaman a `fetch`: usan los servicios de `packages/shared`, que añaden el token
  y lo renuevan cuando caduca.
