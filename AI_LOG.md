# AI_LOG

Herramienta: Claude Code (Anthropic). Modelo: Claude Opus 5.5.

## 1. Limpieza del código del Seminario 7

- **Pregunta:** cómo quitar las pantallas de autores, libros y chat.
- **Prompt:** «Lo mismo que en el backend: esto es el frontend del seminario 7 copiado tal cual. Hay que limpiarlo para Studate: quitar las pantallas de autores, libros y chat y dejar la estructura simple para luego meter lo nuestro. Solo quitar y limpiar. Dime el plan de acción de cómo lo harías.»
- **Incoherencias:** algunos tests usaban `/books` como URL de ejemplo.
- **Solución:** cambiados a `/users`. Mantuvimos paginación, modal de confirmar, selector de vista y utils para reutilizarlos.

## 2. Lista de usuarios

- **Pregunta:** lista paginada con búsqueda y filtros.
- **Prompt:** «Empezamos por la lista de usuarios paginada con búsqueda y filtros. Primero quiero ver cómo está montada la paginación en el backend antes de decidir cómo hacer esto, explícamela. ...Vale, ahora que lo entiendo: quiero 10 usuarios por página y algunos filtros, los más típicos. ¿Qué filtros me sugieres? Dame el plan de acción.»
- **Incoherencias:** propuso filtrar por titulación y la API no tenía ese filtro. En el móvil, el select de titulaciones se salía de la pantalla.
- **Solución:** añadimos el filtro en el backend y limitamos el ancho del select.

## 3. Formulario de usuario

- **Pregunta:** crear y editar usuarios con rol y activo.
- **Prompt:** «Ahora el formulario de usuario: crear, editar, rol y activo. Es básicamente el register que ya tenemos, pero hecho bien y adaptado a los roles. Lo de activo es importante, porque todo lo que venga después tiene que saber si un usuario está activo o no: si no lo está, no puede usar la API. Dame el plan de acción.»
- **Incoherencias:** un usuario desactivado seguía usando la API con su token. El test del formulario navegaba a `/users` sin esa ruta y Vitest daba errores.
- **Solución:** arreglo en `VerifyToken` del backend (el interceptor ya cerraba la sesión con el 401) y una ruta vacía `users` en el test.

## 4. Archivar, restaurar y eliminar

- **Pregunta:** acciones de soft delete y hard delete en la lista.
- **Prompt:** «Ahora archivar, restaurar y eliminar desde el backoffice. Aquí ya hay un poco más de chicha. Como hacemos soft delete, primero se archiva y se puede restaurar; eliminar ya es el hard delete. Cuando quiera eliminar para siempre, que me salga un modal de "¿Estás seguro de que quieres eliminar esto?" y, si le doy, se elimina. ¿Cómo lo harías? Plan de acción.»
- **Incoherencias:** ninguna importante.
- **Solución:** un solo `confirm-modal` para archivar y eliminar, y sin botones en la fila del propio admin.

## 5. Backoffice solo para admin

- **Pregunta:** que el backoffice solo lo use el admin.
- **Prompt:** «Ahora que ya tenemos la zona de usuarios, esto lo tienen que administrar los administradores. Hay que rehacer el backoffice bien hecho: login y guards solo para admin, y adaptarlo a los modelos nuevos. Plan de acción.»
- **Incoherencias:** los tests seguían usando la contraseña del seminario.
- **Solución:** `adminGuard` en todas las rutas del backoffice, la etiqueta "Backoffice" en la barra y los tests con la contraseña nueva.

## 6. Pantallas de La Orla

- **Pregunta:** mockup y pantallas de los votos.
- **Prompt:** «Ahora las pantallas de La Orla (Grade). Antes de programar, hazme un mockup para ver cómo quedaría esta pantalla.» y «Y si luego hay que usarlo desde el teléfono, que esta pantalla sea responsive, que se vea bien en el móvil.»
- **Incoherencias:** puso la ayuda "si los dos se han dado A+, se abre un Date" cuando los Dates todavía no existían.
- **Solución:** la quitamos y la volvimos a poner al hacer los Dates.

## 7. Pantallas de Dates

- **Pregunta:** pantallas de Dates para el admin y para cada usuario.
- **Prompt:** «Las pantallas de Dates, igual que las de La Orla: primero el mockup para verlo, y responsive desde el principio para que se vea en el móvil.»
- **Incoherencias:** una interfaz llamada `Date` tapa el `Date` de JavaScript. Para elegir "con quién", un usuario normal no puede llamar a `GET /users`.
- **Solución:** la interfaz se llama `StudateDate` y se usa `GET /users/directory`, que añadimos en el backend.

# Mínimo 1

### 1. Requisitos del examen

- **Pregunta:** cómo vamos a trabajar durante el Mínimo 1.
- **Prompt:** «Estamos en el examen del mínimo 1 y ahora te paso los requisitos a cumplir. Hay que hacer commits constantes de cada cosa relevante que hagamos. Como lo hemos hecho en AI_LOG hay que registrar los prompts que hagamos en cada repositorio. Primero modificaremos el backend y luego el frontend, yo te dictaré el orden de las cosas. Una cosa que tiene que usarse bien es el JWT: lo que hagamos solo tiene que tener acceso el rol de admin, ya que modificaremos el backoffice, terreno del admin. En cada repositorio ya estamos en la rama develop; por cada feat relevante que hagamos tiene que estar en su propia rama con sus commits, que se acabarán pasando a develop y lo subiré yo a main.»
- **Incoherencias:** ninguna importante.
- **Solución:** una rama `feat/<modelo>` por funcionalidad que sale de `develop` y vuelve a ella con un merge `--no-ff`, sin push y sin tocar `main`. Las rutas nuevas llevan `VerifyToken` + `RequireRole('admin')` en el backend y `adminGuard` en el frontend. Los prompts se registran en `AI_LOG.md` y en `AI_LOG_M1.md`.

### 2. Elección del nuevo modelo

- **Pregunta:** qué modelo nuevo añadir que se relacione con una entidad existente que no sea User y que tenga un vector de subdocumentos con al menos 3 tipos de datos distintos.
- **Prompt:** «Empezaremos a crear un nuevo modelo tanto en el backend como en el frontend. Tienes nuestro blog que explica nuestra idea de proyecto (https://studateapp.blogspot.com/). Ahora me gustaría que me recomendaras un modelo que cumpla con los siguientes requisitos: nuevo modelo con relación a una entidad existente que no sea user. Ha de contener un vector de objetos (subdocumentos) con al menos 3 tipos de datos distintos. Primero decidimos este modelo y una vez lo tengamos claro procederemos a hacer el feat, que lo llamaremos por el nombre del modelo escogido. Y para que no haya dudas, solo trabajaremos dentro del backoffice.»
- **Incoherencias:** el blog no habla de un rol admin: el Plan lo cierran los dos usuarios desde la app. Aquí el que lo gestiona es el admin, desde el backoffice.
- **Solución:** elegimos el modelo `Plan`, que en el blog es el "Cambio de Aula". Va relacionado con `Date` (un Plan por Date) y tiene un vector `spins` con las tiradas de la ruleta: `place` (String), `walkingMinutes` (Number), `scheduledAt` (Date) y `accepted` (Boolean).

### 3. Requisitos totales y plan por feats

- **Pregunta:** qué hay que hacer en total con `Plan` y cómo dividirlo en feats, separando backend y frontend.
- **Prompt:** «Una vez tengamos el modelo Plan (usemos su nombre en inglés) hay que hacer su CRUD completo (hard delete y soft delete incluidos) más lo que sea necesario para realizar el mínimo 1. Hay que hacer la paginación desde el servidor, usando populate en MongoDB para las relaciones. Esto tiene que poder filtrarse con al menos 2 combinaciones a la misma ruta de la lista (uno de texto y otro que sea necesario, que no sea texto). Por supuesto esto tiene que estar correctamente validado con Joi, usando los 400, 422, 404, 409. Ya en el frontend tenemos que añadir un Service nuevo que concentre todas las peticiones. Necesitamos 2 nuevos componentes standalone (lista y formulario/detalles) integrados en una vista existente de la entidad relacionada. Usaremos 3 llamadas del nuevo endpoint, obligatoriamente el listado paginado (paginación de servidor + cerca). Cuando hagamos la parte visual quiero un mockup, un HTML que guardarás en el repo de frontend para ver cómo quedará la página modificada. Dime el plan de acción dividido en feats y qué pertenece al backend y qué al frontend.»
- **Incoherencias:** la vista de Dates la usan el admin y los usuarios normales (la ruta solo tiene `authGuard`), así que los componentes de Plan no pueden ir protegidos por la ruta. Además, borrar un Date para siempre dejaría su Plan huérfano.
- **Solución:** tres feats en el backend (`feat/plan-model`, `feat/plan-list`, `feat/plan-crud`) y cuatro en el frontend (`feat/plan-mockup`, `feat/plan-service`, `feat/plan-list`, `feat/plan-form`). Los componentes van dentro de la vista de Dates, solo con `isAdmin()`, y la API responde 403 a cualquier rol que no sea admin. Al borrar un Date se borra también su Plan.

### 4. B1: modelo Plan (`feat/plan-model`)

- **Pregunta:** cómo es el modelo `Plan`, su validación con Joi y sus datos de ejemplo.
- **Prompt:** «Me parece bien la división. Por cada feat quiero ver el código nuevo que vas a añadir, así validando tu plan de acción por cada feat con mi ok. Para el feat 3 te pediré el mockup HTML que te he mencionado previamente. Venga, empezamos con el B1, dime cuál es el plan de acción (recuerda que quiero ver el código que vamos a implementar).»
- **Incoherencias:** ninguna en el código. Antes de proponerla comprobamos que la regla custom de Joi ("una sola tirada aceptada") da un error con `details`, que el ErrorHandler responde como 422. El permiso de Claude Code bloqueó `npm run seed -- --reset` porque borra la BD, así que lo lancé yo a mano.
- **Solución:** `src/models/Plan.ts` con el subdocumento `Spin` (String, Number, Date, Boolean), los esquemas Joi `plan.create`, `plan.update` y `planList`, y Planes de ejemplo en el seed.

### 5. B2: listado paginado y detalle de Planes (`feat/plan-list`)

- **Pregunta:** cómo listar los Planes paginados desde el servidor, con populate y filtros combinables, solo para admin.
- **Prompt:** «Ya está hecho. Comprueba que está bien, haz los commits, cierras el feat y procedemos al siguiente feat donde me dirás el plan de acción.»
- **Incoherencias:** la búsqueda con regex no ignora los acentos: "cafeteria" no encuentra "Cafetería" (sí lo encuentra "cafe").
- **Solución:** `PlanService.getPlans` hace `find` + populate anidado (Plan, luego Date, luego los dos usuarios) + `skip`/`limit` + `countDocuments`. Los filtros `search`, `status`, `date` y `archived` se combinan en `GET /plans`, y `GET /plans/:planId` devuelve el detalle. Las dos rutas llevan `VerifyToken` + `RequireRole('admin')`.

### 6. B3: CRUD de Planes (`feat/plan-crud`)

- **Pregunta:** cómo crear, editar, archivar, restaurar y eliminar Planes con los códigos 404 y 409 correctos, solo para admin.
- **Prompt:** «Procede, tienes mi ok» (cierre de B2, junto al que Claude propuso el plan de B3) y «OK» (aprobación del plan de B3).
- **Incoherencias:** el borrado físico de un Date dejaba su Plan huérfano: el populate habría devuelto `date: null`. En las pruebas, un `POST /plans` sin body daba 500: Express 5 deja `req.body` en `undefined` y Joi lo da por bueno aunque haya campos `required`. El fallo venía de antes y también afectaba a `POST /grades` y `POST /dates`.
- **Solución:** `PlanService` devuelve `{ error }` y el controlador lo traduce a 404 o 409 con una tabla de mensajes. El Plan se edita con `save()` para que pasen los validadores del modelo. El hard delete solo se permite si el Plan está archivado, y `DateService.deleteDate` elimina también el Plan del Date. `ValidateJoi` valida `req.body ?? {}`, así que una petición sin body responde 422.

### 7. F1: mockup de la vista de Dates con los Planes (`feat/plan-mockup`)

- **Pregunta:** cómo quedará la vista de Dates del admin con los dos componentes nuevos de Plan.
- **Prompt:** «Seed reseteado. Vale, pues entonces móntame ya el mockup de la página que vamos a modificar, así te valido si me parece bien el resultado final.»
- **Incoherencias:** para enseñar en la tabla de Dates qué Date tiene Plan habría que pedir los Planes de cada fila, una petición por Date.
- **Solución:** `mockups/plan-dates.html`, un HTML estático con los estilos y los datos reales del seed. El botón "Plan" de cada Date filtra la lista de Planes por ese Date (`GET /plans?date=`), así que basta con una sola llamada. Los Planes salen en una sección nueva debajo de los Dates (`app-plans-list`), y el formulario y detalle (`app-plan-form`) se abre como panel en la misma vista. Todo solo para el admin.

### 8. F2: modelo y PlanService del frontend (`feat/plan-service`)

- **Pregunta:** cómo concentrar en un solo servicio todas las peticiones a `/plans`.
- **Prompt:** «Tienes mi visto bueno del resultado final, procede.» (validación del mockup; Claude cierra F1 y propone el plan de F2)
- **Incoherencias:** al editar, las tiradas llegan de la API con su `_id`, pero el esquema Joi de la tirada no lo acepta (422). Antes de enviarlas hay que quitarlo.
- **Solución:** `models/plan.model.ts` con los tipos del Plan tal como llega con el populate y el tipo `SpinInput` (la tirada sin `_id`). `services/plan.service.ts` con las 7 llamadas: listado con `search`, `status`, `date` y `archived`, detalle, crear, editar, archivar, restaurar y eliminar. Lleva su spec de Vitest.

### 9. F3: lista de Planes en la vista de Dates (`feat/plan-list`)

- **Pregunta:** cómo integrar un componente standalone con la lista paginada de Planes en la vista de Dates, solo para el admin.
- **Prompt:** «procede» (aprobación de F2; Claude cierra F2 y propone el plan de F3)
- **Incoherencias:** en el mockup, el botón "Plan" de un Date con el Plan archivado saltaba solo a "Archivados". Con datos reales, la API filtra siempre por `archived` y no se sabe de antemano si ese Date tiene el Plan archivado. Además, el spec de `DatesList` del admin fallaría con la petición nueva a `/plans` si no se actualiza.
- **Solución:** `components/plans-list` (standalone) con el buscador, el estado y Activos/Archivados combinados en `GET /plans`, paginación de servidor, populate de la pareja, y archivar, restaurar y eliminar con `confirm-modal`. `DatesList` lo muestra solo si `isAdmin()` y su botón "Plan" le pasa el Date con un `input()`. Si ese Date no tiene un Plan activo, la lista lo dice y avisa de que puede estar en "Archivados".

### 10. F4: formulario y detalle de un Plan (`feat/plan-form`)

- **Pregunta:** cómo crear, editar y ver un Plan con un componente standalone de formulario y detalle, con las tiradas como lista dinámica.
- **Prompt:** «procede» (aprobación de F3; Claude implementa F3, la prueba contra la API real y propone el plan de F4)
- **Incoherencias:** en la prueba real de F3, la barra de filtros heredaba el `justify-content: space-between` global y separaba los controles (lo corregimos). Para F4: el `<input type="datetime-local">` trabaja en hora local sin zona y la API guarda ISO en UTC, así que hay que convertir en los dos sentidos. Además, al editar las tiradas llegan con `_id` y Joi no lo acepta. En la prueba real, al eliminar un Date la lista de Planes seguía mostrando su Plan (que la API ya había borrado en cascada) porque `DatesList` no avisaba a `PlansList`.
- **Solución:** `components/plan-form` (standalone) con formulario reactivo: `FormArray` de tiradas (de 1 a 3) y un validador de grupo con las mismas reglas que Joi (una sola aceptada; confirmado con aceptada). Pide el detalle con `GET /plans/:id`, crea con `POST` y edita con `PUT` enviando `SpinInput` sin `_id`. Un Plan archivado se ve en solo lectura. `plans-list` lo abre con "Nuevo Plan", "Editar" y "Ver", y recarga la página al guardar. Al eliminar un Date, `DatesList` quita el filtro de ese Date o recarga la lista de Planes (con `viewChild`).

### 11. Formato de Prettier en dates-list (`fix/dates-list-format`)

- **Pregunta:** dejar con el formato de Prettier los ficheros de la vista de Dates que hemos tocado.
- **Prompt:** «Arregla lo del formato como un fix.»
- **Incoherencias:** en el frontend había 22 ficheros que ya no cumplían Prettier antes del examen. Solo 3 (los de `dates-list`) se han tocado en el Mínimo 1.
- **Solución:** `prettier --write` solo en `dates-list.ts`, `.html` y `.spec.ts`, en su propia rama de fix. Comprobamos que, quitando espacios, saltos de línea y comas finales, el contenido es idéntico (solo cambia el formato). Los tests, el lint y el build siguen igual. Los otros 19 ficheros no se tocan para no mezclar cambios ajenos al examen.

# Sprint 2

Modelo en el Sprint 2: Claude Fable 5.2.

### 1. Estructura: fuera el Angular y esqueleto del monorepo (`feat/estructura`)

- **Pregunta:** cómo pasar el repo del backoffice en Angular a un monorepo con la web en React, la app del móvil y lo compartido, sin perder el historial.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Empezamos por la estructura, que es la base de todo. Las tareas son las del bloque 1 del plan (de la 1 a la 15). [...] Después el frontend. Hay que quitar todo lo de Angular y hacer limpieza, pero se quedan los AI_LOG y el historial de git, porque tiene que haber continuidad. Luego el esqueleto del monorepo: la web, el móvil y lo compartido. La web y el móvil tienen que tener el mismo estilo visual, el del blog, así que el tema va en un solo sitio, y desde el principio quiero usar bien el CSS global, para ir logrando un estilo unificado y no crear cosas únicas por página. En lo compartido van los modelos, el cliente HTTP con JSON Web Token para absolutamente todo y los servicios de la API: es pasar lo que teníamos en Angular a React. La web se hace a partir del Seminario 8 de React y programando con su mismo estilo; al menos en estos primeros pasos, es básicamente adaptar el Seminario 8 a lo nuestro. Los roles son solo dos: administrador y estudiante. Las cosas se hacen por feats: una rama por grupo de tareas, como en el Mínimo 1, y un commit por tarea. Dime el plan de acción.» Después de ver el plan lo aprobamos tal cual («procede») y le pedimos que, si salía alguna incompatibilidad que no hubiéramos tenido en cuenta, la dejara bien resuelta pensando en el futuro.
- **Incoherencias:**
  - El Seminario 8 de React pide React `^19.2.8` y el de React Native fija React `19.2.3`, que es la versión exacta que necesita Expo SDK 57. En un monorepo las dependencias se instalan juntas, y dos copias de React dan errores al ejecutar.
  - El plan ponía la app del móvil en esta rama, pero tiene que arrancar leyendo el tema de `packages/shared`, que se hace en la rama siguiente.
  - El plan decía Node 22 en el `.nvmrc`; el backend ya usa Node 24 y Expo SDK 57 pide 22.13 como mínimo.
- **Solución:**
  - Tag `angular-sprint1` en el último commit con Angular y un commit que solo borra: código, configuración, GUIA y EJERCICIO. Se quedan el historial, los AI_LOG, el LOGS y el mockup.
  - `package.json` raíz con npm workspaces (`apps/*` y `packages/*`) y los comandos comunes (`dev:web`, `dev:movil`, `lint`, `typecheck`, `test` y `build`); `.nvmrc` con Node 24; `.gitignore`, Prettier y oxlint con una sola configuración para todo; y `packages/shared` como paquete vacío.
  - React se fija a `19.2.3` en la raíz con `overrides`, para que la web y el móvil usen la misma copia.
  - Una regla del linter prohíbe `window`, `document` y `localStorage` dentro de `packages/shared`, porque ese código también se ejecuta en el móvil.
  - La app del móvil pasa a su propia rama (`feat/movil-base`), después de `feat/shared`.

### 2. Lo compartido: modelos, cliente HTTP con JWT, servicios y tema (`feat/shared`)

- **Pregunta:** cómo pasar a React lo que teníamos en Angular (modelos, interceptor del JWT y servicios) de forma que lo usen igual la web y la app del móvil.
- **Prompt:** el mismo del bloque de estructura (entrada anterior). De esta rama es la parte: «En lo compartido van los modelos, el cliente HTTP con JSON Web Token para absolutamente todo y los servicios de la API: es pasar lo que teníamos en Angular a React. [...] La web y el móvil tienen que tener el mismo estilo visual, el del blog, así que el tema va en un solo sitio.»
- **Incoherencias:**
  - El interceptor de Angular decidía si renovar el token comparando el mensaje del 401 con el texto "El token ha caducado". Al recargar la página (sin token en memoria) el mensaje es otro y se cerraba la sesión.
  - El refresh token se guarda distinto en cada plataforma (cookie HttpOnly en la web, almacén cifrado en el móvil), pero `packages/shared` no puede importar nada del navegador ni de Expo.
  - Cada listado de la API llama a su lista con un nombre distinto (`users`, `dates`, `plans`...), y así un hook de listas no sirve para todos.
  - Sin conexión, el refresh falla igual que con una sesión caducada: tratarlos igual cerraría la sesión por un corte de red.
- **Solución:**
  - Modelos en TypeScript de los ocho modelos del backend y `Paginated<T>`. El estudiante es un `User` con rol `user`.
  - `http.ts` con la forma del `request()` del Seminario 8 y lo que hacía el interceptor: el access token solo en memoria, `Authorization` en todo salvo registro, login, refresh y logout, y ante cualquier 401 una sola renovación en curso (compartida por las peticiones que fallen a la vez) y un reintento. Si no se puede renovar, se avisa de que la sesión se ha perdido. Un fallo de red devuelve un error con `status 0` y no cierra la sesión.
  - Lo que cambia entre plataformas va en un adaptador que cada app pasa con `configureHttp()`: la web pone `credentials: 'include'`; el móvil, la cabecera `X-Client: movil` y un almacén para el refresh token.
  - Servicios de `auth`, `users`, `grades`, `dates` y `plans`, que devuelven los listados como `Paginated<T>`. La sesión (el usuario) vive en un store de Nanostores, `$user`.
  - `tokens.ts` con los colores, tipografías, radios, sombras y espacios del blog.
  - Tests con Vitest: 15 del cliente HTTP (token en cada petición, renovar y reintentar, una sola renovación, sesión perdida, web y móvil) y 7 del servicio de autenticación.

### 3. La app del móvil, vacía y con el tema común (`feat/movil-base`)

- **Pregunta:** cómo meter el proyecto de Expo del Seminario 8 de React Native en el monorepo y que arranque con el mismo tema que la web.
- **Prompt:** el mismo del bloque de estructura (entrada 1). De esta rama es la parte: «Luego el esqueleto del monorepo: la web, el móvil y lo compartido. La web y el móvil tienen que tener el mismo estilo visual, el del blog, así que el tema va en un solo sitio.»
- **Incoherencias:**
  - El plan preveía un `metro.config.js` preparado para el monorepo. La documentación de Expo dice que desde el SDK 52 Metro se configura solo en un monorepo, y que una configuración manual antigua hay que quitarla.
  - `npm install` fallaba: una dependencia indirecta de Expo Router (`@expo-google-fonts/material-symbols`) tiene publicada la versión 0.4.55 sin su fichero, y npm respondía 404.
  - El proyecto del seminario trae pantallas de autores, libros, permisos y teoría, y dependencias que solo usan esas pantallas.
- **Solución:**
  - `apps/movil` con lo mínimo del proyecto del seminario: `app.json`, Expo Router y una pantalla de inicio. Sin `metro.config.js`.
  - Esa dependencia se fija en los `overrides` de la raíz a la 0.4.49, que es la que usa el proyecto del seminario.
  - La pantalla de inicio pinta la marca y los colores con `tokens` de `@studate/shared`: ni un color escrito a mano. La URL de la API se lee de `EXPO_PUBLIC_API_URL`.
  - Comprobado sin teléfono: `expo export` empaqueta la app para web y para Android dentro del monorepo, `expo install --check` da las versiones por buenas y solo hay una copia de React (19.2.3) y de React Native. Queda por verla en un teléfono con Expo Go.

### 4. La web: base, CSS global, armazón, login y rutas por rol (`feat/web-base`)

- **Pregunta:** cómo montar la web a partir del Seminario 8 de React, con un CSS global que salga del tema, y dejarla entrando con JWT según el rol.
- **Prompt:** el mismo del bloque de estructura (entrada 1). De esta rama es la parte: «Desde el principio quiero usar bien el CSS global, para ir logrando un estilo unificado y no crear cosas únicas por página. [...] La web se hace a partir del Seminario 8 de React y programando con su mismo estilo; al menos en estos primeros pasos, es básicamente adaptar el Seminario 8 a lo nuestro. Los roles son solo dos: administrador y estudiante.»
- **Incoherencias:**
  - El diseño acordado usa "container queries" para pasar de móvil a escritorio, porque dentro del documento cada pantalla va en un marco. En la web real el marco es la ventana.
  - El hook `useListControls` del seminario busca y pagina en el navegador, y nuestro requisito es paginar en el servidor.
  - El registro del diseño pide fecha de nacimiento y titulación y comprueba el dominio de la universidad, pero la API solo acepta nombre, correo y contraseña.
  - Las clases de los componentes del seminario (`.modal`, `.toast`, `.pagination`) venían de su hoja de estilos, que tiene sus propios colores.
  - En las pruebas en el navegador: una rejilla dejaba que la página se desbordara a lo ancho en el móvil, y una regla del menú lateral cortaba las iniciales del usuario.
- **Solución:**
  - `apps/web` con la estructura del seminario (components, context, hooks, utils y config), sin autores, libros ni favoritos y sin `useListControls`. La URL de la API se lee de `VITE_API_URL`.
  - `aplicarTema()` vuelca los tokens como variables CSS antes del primer render. Todo el estilo vive en `global.css` y `componentes.css`, con `@media (min-width: 900px)` y sin un color escrito a mano. Los componentes del seminario se han pasado a esas clases y `/estilos` las enseña todas.
  - Un solo componente `Armazon` para el estudiante y el admin: menú lateral en escritorio y, en estrecho, pestañas abajo o fila de secciones. `NavLink` marca la página activa con `aria-current`.
  - Login y registro con `useForm` y `Field`. El registro pide solo lo que acepta la API; el resto del perfil irá en Mi perfil.
  - `main.tsx` espera a `restoreSession()` antes de pintar. `SoloConSesion`, `SoloRol` y `SoloSinSesion` hacen de guards y leen el usuario del store, así que reaccionan solas al cerrar o perder la sesión.
  - Las rejillas usan `minmax(0, 1fr)` y la regla del menú lateral se limita al nombre y al correo.
  - 18 tests en la web (12 de las rutas según el rol) y la comprobación en el navegador contra la API local, a 1366 px y a 390 px.

### 5. Primer despliegue en Docker: la imagen de la web (`feat/docker`)

- **Pregunta:** cómo servir la web compilada con nginx dentro de Docker, con las rutas de la SPA y el proxy a la API, a partir del Seminario 10.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Con la estructura hecha y el login funcionando, toca el primer despliegue en Docker (bloque 2 del plan, de la 16 a la 19). Lo hacemos ya, con poco dentro, para ver si hay problemas con el servidor y no dejarlo para el final. Se hace como en el Seminario 10: te paso los repos del seminario y los datos del servidor. La conexión tiene que ir por HTTPS. [...] Hace falta el Dockerfile de la API, el de la web servida con nginx y el docker compose con MongoDB, la API y la web en el repo de despliegue. Primero que funcione en local y después en el servidor, y al final probar desde fuera que se puede iniciar sesión. Dime el plan de acción.» Después del análisis del Seminario 10: «Continúa con la parte local» mientras se consiguen los datos del servidor.
- **Incoherencias:**
  - El frontend del Seminario 10 usa nginx con la configuración por defecto, y su propio README avisa de que recargar una ruta interna da 404.
  - En el seminario la URL de la API va compilada dentro de la imagen (`http://localhost:1337`): cambiar de servidor obliga a tocar el código y reconstruir.
  - La web importa `packages/shared`, así que su `Dockerfile` no puede construirse desde `apps/web`: necesita la raíz del monorepo, y sin instalar Expo.
- **Solución:**
  - `apps/web/Dockerfile` en dos etapas desde la raíz: `npm ci --workspace` instala solo la web y shared, Vite compila con `VITE_API_URL=/api` y `nginx:1.29-alpine` sirve `dist/`.
  - `apps/web/nginx.conf`: `try_files` devuelve `index.html` en las rutas de React Router, `/api/` se reenvía a `api:1337` (quitando el prefijo) y `/socket.io/` con las cabeceras de WebSocket; los ficheros con hash llevan caché larga. Al salir todo por el mismo origen no hay CORS y la cookie del refresh vive en `/api/auth`.
  - `.dockerignore` deja fuera `node_modules`, `apps/movil`, los tests y cualquier `.env`. Un workflow de GitHub Actions pasa lint, tipos, tests y build y publica la imagen en ghcr.io.
  - Probada con el compose en local: recargar en `/dates` y en `/admin/usuarios` da 200, el login de una estudiante por `/api` entra en La Orla y la sesión se mantiene al recargar.
  - Después, para el HTTPS (`feat/https`): las reglas de nginx pasan a `apps/web/nginx/studate-app.conf`, que el server de http de la imagen (`default.conf`) incluye con `include`, y que el repo de despliegue reutiliza en su server de https. La imagen no cambia con o sin HTTPS.

### 6. La Orla en la web (`feat/orla-web`)

- **Pregunta:** cómo montar la pantalla de La Orla en la web con el estilo del blog, el gesto de deslizar bien depurado y la pantalla de ¡Date!
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ahora la pantalla principal de Studate, La Orla (bloque 3 del plan, de la 20 a la 25). [...] Después la parte visual, con el estilo del blog y el CSS global, y que funcione bien. Hay que debuguear bien el gesto de pasarlo a la derecha y a la izquierda: a la derecha es A+ y a la izquierda F, con el ratón y con el dedo. Dime el plan de acción.»
- **Incoherencias:**
  - La plantilla enseña "gustos" (etiquetas de aficiones) que el modelo no tiene. Se adaptó a los datos reales: nombre con la edad (calculada de birthDate), titulación, "qué busca" y bio.
  - El aviso de deshacer llamaba a un setState del padre dentro del actualizador de estado del contador, y React avisaba de "setState mientras se pinta otro componente". Se arregló calculando el tiempo restante de una hora de fin y avisando al padre fuera del actualizador.
- **Solución:**
  - `orlaService` y sus modelos en `packages/shared`. La pantalla `Orla.tsx` con los estados (cargando, normal, vacío, error), los botones, el cupo y las flechas del teclado.
  - El gesto en `ExpedienteCard` con Pointer Events (ratón y dedo) y un helper `voteFromDrag` con el umbral, con su test. Los botones y las flechas reutilizan la misma animación de "salir volando". Respeta `prefers-reduced-motion`.
  - El aviso de deshacer con cuenta atrás (`UndoToast`) y la pantalla ¡Tenéis Date! (`MatchScreen`). Todo el CSS con las variables del tema, copiando la plantilla.
  - Probado en el navegador contra la API local (votar, ¡Date!, deshacer, cupo, teclado) a 1366 px y a 390 px; el arrastre físico queda por mirar a mano.

### 7. Mi perfil en la web (`feat/perfil-web`)

- **Pregunta:** cómo hacer la pantalla de Mi perfil (Expediente, foto y contactos de confianza opcionales) con el CSS global.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ahora Mi perfil (bloque 4 del plan, de la 26 a la 28). Es lo mismo que en cualquier web que tiene un "mi perfil": tu zona de ajustes, pero personales. El estudiante edita su Expediente y su foto, pero no puede cambiarse el rol. [...] Aquí van también los contactos de confianza, y tienen que ser opcionales: no hay que obligar a nadie a ponerlos. Mismo estilo visual y mismo CSS global que el resto. Primero el backend y después la web. Dime el plan de acción.»
- **Incoherencias:**
  - Una foto de móvil pesa varios MB y la API admite 200 KB en base64: hay que reducirla en el navegador antes de enviarla.
  - Joi no acepta cadenas vacías en la fecha, la titulación ni "qué busco", pero el formulario las tiene vacías cuando no hay dato: solo se envían si tienen valor (la bio sí puede ir vacía).
  - Las pantallas no deben cambiar la sesión, pero al guardar el perfil el menú tiene que enseñar el nombre y la foto nuevos.
- **Solución:**
  - `imageToDataUrl` reduce la foto con un `<canvas>`; `useForm` para los campos de texto y un estado aparte para la foto y la lista de contactos (hasta 3, editados en sitio).
  - `refreshMe` en el store de la sesión, documentado como la única excepción: refresca la copia del propio usuario.
  - Probado en el navegador: guardar y recargar conserva los cambios; a 1366 px y a 390 px.

### 8. Mis Dates y el chat en la web (`feat/chat-web`)

- **Pregunta:** cómo hacer Mis Dates (las bandejas con su reloj) y el chat de cada Date en tiempo real con socket.io, con el JWT en el socket y el CSS global.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Toca montar lo de las citas: Mis Dates y el chat (bloque 5 del plan, de la 29 a la 33). Aquí es donde volvemos a usar socket.io, y como es un chat, tiene que ser en tiempo real. Usa bien JSON Web Token también en el socket: sin token no se conecta nadie. [...] Primero el backend y después la web, con el estilo y el CSS global de siempre. Dime el plan de acción.» Diego pidió que se hicieran todos los bloques seguidos sin parar en cada uno, preguntando solo si surgía algo.
- **Incoherencias:**
  - La plantilla enseña en cada tarjeta el último mensaje, pero `GET /dates` no lo trae: se enseña en su lugar a quién le toca (pendientes) o cuándo empezó (en curso), que es lo que necesita el estudiante para decidir dónde entrar.
  - La plantilla tiene la lista, el chat en curso y el chat "no es tu turno" como tres pantallas; en la web son una sola con dos columnas en escritorio y una en el móvil, y el turno es un estado de la misma conversación.
  - El socket no cuelga de `/api`: en el servidor la web tiene `VITE_API_URL=/api` y socket.io tiene que ir contra el origen de la página (nginx ya reenvía `/socket.io`). Y el token del handshake tiene que ser el actual en cada reconexión, no el de cuando se abrió.
  - Los botones de ayuda y de más opciones de la cabecera del chat son del bloque de seguridad: aquí solo queda el hueco.
- **Solución:**
  - `chat.service.ts` en `packages/shared` con `connectChat()` (origen deducido de la URL de la API, token con función en `auth`, renovación y reconexión con "El token ha caducado") y el contrato de eventos en `chat.model.ts`. `dateService.getMyDates` y `getMessages` (página 1, los más nuevos).
  - `MisDates.tsx` con las dos columnas y un solo socket por pantalla (`useChat`); `ListaDates` con bandejas, aviso y reloj (`useNow`); `Charla` con el historial, la sala, el turno, la prórroga, los ✓✓ y los separadores de día. CSS nuevo en `componentes.css` con las variables del tema.
  - Probado en el navegador contra la API local con Júlia respondiendo desde otro socket; a 1366 px y a 390 px.

### 9. Seguridad en la web (`feat/seguridad-web`)

- **Pregunta:** cómo poner bloquear, mandar un parte y el botón de ayuda en la web, a un toque desde el Expediente y desde el chat, con el CSS global.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ahora las funcionalidades de conciencia digital, la seguridad (bloque 6 del plan, de la 34 a la 38). Bloquear: si alguien te da mala espina, lo bloqueas y ya no vuelve a aparecer, ni en La Orla ni en los chats. Reportar: de momento el parte va al administrador [...]. Y el botón de ayuda con los contactos de confianza, que son opcionales: no se obliga a nadie a tenerlos, y si no hay, el aviso llega igualmente a los administradores. Primero el backend y después la web. Dime el plan de acción.»
- **Incoherencias:**
  - La plantilla tiene las tres ventanas como pantallas aparte sobre el chat; aquí son ventanas que se abren desde el chat y también desde el Expediente de La Orla, donde la plantilla no tenía ningún botón de más opciones.
  - La tarjeta del Expediente tiene un `transform` para el gesto de deslizar, así que una ventana con `position: fixed` dentro de ella se pintaba mal, y además la tarjeta capturaba el puntero y se quedaba con los clics de la ventana. Primer intento: el menú se abría pero no respondía a los clics.
  - La ventana de ayuda tiene que decir a cuántos contactos se avisa, pero el usuario de la sesión no trae los contactos (son privados y solo vienen en `GET /users/me`).
- **Solución:**
  - `Ventana` con un portal en el `body` y `stopPropagation` del `pointerdown`; `AccionesSeguridad` (menú, parte y bloqueo) reutilizado en el Expediente (prop `acciones` de `ExpedienteCard`) y en la cabecera del chat; `BotonAyuda` + `AyudaModal`, que pide `GET /users/me` al abrirse.
  - Servicios y eventos nuevos en `packages/shared`. Tras bloquear, La Orla carga el siguiente Expediente y el chat vuelve a Mis Dates con el Date cerrado fuera de las bandejas.
  - Probado en el navegador contra la API local (parte, bloqueo desde los dos sitios, ayuda con el aviso simulado en el log), a 1366 px y a 390 px.

### 10. El backoffice en React (`feat/backoffice`)

- **Pregunta:** cómo rehacer en React el backoffice del Angular del Sprint 1 (usuarios, La Orla, Dates y Planes) y añadir la seguridad (alertas y partes), con la paginación en el servidor y solo para el admin.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ahora el backoffice (bloque 7 del plan, de la 39 a la 43). Es lo más simple que hay: lo que teníamos en Angular, rehecho en React con el estilo visual que ya hemos acordado, adaptado al backoffice, y con el mismo CSS global que la app del estudiante. Usuarios, La Orla, Dates y Planes, y la parte de seguridad: las alertas de ayuda y los partes. Recuerda los requisitos de siempre: la paginación de 10 en 10 se hace en el servidor, para que el proyecto sea eficiente, y solo entra el administrador. Dime el plan de acción.»
- **Incoherencias:**
  - La plantilla filtra los votos "por persona" con una búsqueda de texto, pero la API solo filtra por el id del usuario: se usa un desplegable con los estudiantes del directorio.
  - La tabla de Dates de la plantilla tiene una columna "Plan", que obligaría a una petición por fila: se quita y los Planes tienen su propia pestaña con la pareja de cada uno.
  - Las alertas solo traen el id del Date: para decir "Date con Pau" hay que pedir cada Date aparte (son pocas por página).
  - El Angular del Sprint 1 tenía el formulario de crear y editar Planes; aquí los Planes se ven, se archivan, se restauran y se eliminan, pero no se crean a mano: el Cambio de Aula del estudiante no está en el plan de este sprint y crear Planes desde el backoffice no aporta.
- **Solución:**
  - `usePagedList` y las piezas de `components/admin/` para que las cinco pantallas paginen y pinten igual, con la tabla en escritorio y tarjetas en el móvil.
  - `UsuariosAdmin` y `UsuarioForm` (con `useForm` y la foto reducida como en Mi perfil), `OrlaAdmin`, `DatesAdmin` (pestañas, detalle con el historial, cerrar con motivo) y `SeguridadAdmin` (socket con `alert:new` y `alert:updated`, atender, revisar partes).
  - Probado en el navegador como admin, con una alerta lanzada desde la API para ver que llega sin recargar; a 1366 px y a 390 px.

### 11. La app del móvil (`feat/movil`)

- **Pregunta:** cómo hacer la app del estudiante en el móvil con Expo, con el mismo aspecto que la web y reutilizando lo compartido del monorepo, con el refresh token guardado de forma segura.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ahora la app del móvil (bloque 8 del plan, de la 44 a la 48): lo mismo que la web, pero para el móvil y con el mismo estilo visual, sacado del tema compartido. No es lo más importante, pero hay que hacerlo. De momento sin funciones nativas. Se hace a partir del Seminario 8 de React Native y con lo compartido del monorepo: los modelos, el cliente HTTP con JSON Web Token y los servicios. En el móvil el refresh va en el body y se guarda de forma segura. Al final tiene que funcionar contra el servidor, por HTTPS. Dime el plan de acción.»
- **Incoherencias:**
  - "Sin funciones nativas" deja fuera la galería del teléfono: la foto de perfil se ve en el móvil pero se cambia desde la web.
  - El gesto de deslizar de la web usa Pointer Events del navegador, que no existen en React Native: se rehace con `PanResponder` y `Animated` (sin añadir librerías nativas), con el mismo umbral.
  - Los textos de tiempo ("quedan 23 h", "hoy a las 16:43") estaban en la web y el móvil los necesita igual: se mueven al paquete compartido con sus tests.
  - No se puede probar en un teléfono desde aquí: la app se ha probado en el navegador con `expo start --web` (react-native-web), que cubre las pantallas, la sesión, el socket y las hojas; el gesto físico y el almacén cifrado quedan por mirar con Expo Go.
- **Solución:**
  - `configureHttp` con `X-Client: movil` y `expo-secure-store` como almacén del refresh token; el layout raíz recupera la sesión y protege las rutas; pestañas con Expo Router.
  - Las cuatro pantallas con los servicios compartidos y los tokens en `StyleSheet`; el socket con el mismo `connectChat()` de la web; las ventanas de seguridad como hojas (`Modal`).
  - `.env.example` y `README.md` de la app con la URL del servidor por HTTPS y la guía de Expo Go.

### 12. Cierre y documentación (`feat/documentacion`)

- **Pregunta:** cómo dejar el repo listo para la entrega: GitHub Actions con lint, tipos, tests y build, y los LOGS y README al día.
- **Prompt:** «Según la planificación establecida previamente, vamos a proceder de esta forma. Ya toca el segundo despliegue y el cierre (bloque 9 del plan, de la 49 a la 54). [...] También hay que hacer lo de GitHub Actions, con el lint, el build y los tests en cada push, en el backend y en el frontend. Y dejar todo al día: LOGS y README, el diagrama de clases, el flujo de arquitectura, y el GitHub Project y las horas. Dime el plan de acción.»
- **Incoherencias:**
  - El workflow ya existía desde el bloque de Docker con lint, tipos, tests y build: no había que crear nada, solo comprobarlo y documentarlo.
  - La app del móvil no tiene imagen de Docker ni se despliega: en CI solo se comprueban sus tipos.
- **Solución:**
  - Se revisa el workflow y se apunta qué pasa. README de la raíz y de `apps/movil` repasados; el contrato y las tareas de este LOGS, completos.

### 13. La app del móvil a Expo SDK 58 (`develop`)

- **Pregunta:** por qué Expo Go rechaza el proyecto en el teléfono y cómo dejar la app probable en vivo en Android y en iPhone.
- **Prompt:** «Project is incompatible with this version of Expo Go (installed SDK 58, project SDK 57). Analiza la situación y dime qué hacemos. [...] Miremos a ver de pasar a SDK 58. Como es solo un cambio de versión de uno, esperemos que no rompa muchas cosas. Si ves que no es tan largo y no es tan complicado, hazlo. Miguel tiene un iPhone y esto hay que probarlo en vivo.»
- **Incoherencias:**
  - Expo Go de la tienda solo trae el último SDK (58 desde noviembre de 2026) y el proyecto estaba en el 57 del Seminario 8. En Android se puede instalar un Expo Go antiguo con el APK, pero en iPhone no: la única salida para probar en vivo con todo el equipo es subir el proyecto.
  - Al subir sin regenerar el lockfile quedaron una copia vieja de React Native y otra de Reanimated anidadas en `node_modules`: se añaden a los `overrides` de la raíz y se vuelve a generar `package-lock.json`.
  - Dos tipos cambian en React Native 0.88: el `color` que llega al icono de cada pestaña y el `ref` del `ScrollView` del chat (ahora es un componente de función).
- **Solución:**
  - `npx expo install expo@^58 --fix` en `apps/movil`; React 19.3.0 en `apps/web`, `apps/movil` y los `overrides` de la raíz (una sola copia de React); `react-native` y `react-native-reanimated` también en los `overrides`.
  - Lint, tipos, tests y build de la web en verde; la app arranca con `expo start --web`. La prueba en el teléfono, con el Expo Go actual, la hace el equipo.

### 14. La foto de perfil en el móvil (`feat/foto-movil`)

- **Pregunta:** cómo poner la foto de perfil desde el teléfono (galería y cámara) sin salirse de Expo Go ni compilar la app.
- **Prompt:** «Hay cosas que he echado en falta y es lo de la imagen. Eso sí me choca de no tener la imagen, queda un poco mal. ¿Cuánto crees que tardarías en montarlo? Es la única cosa nativa que sí me gustaría dejar hecha desde ya. [...] Si son cinco líneas más, haz también lo de la foto directa, que eso queda bien guapo para la presentación. Procede.»
- **Incoherencias:**
  - El plan decía "sin funciones nativas" en el móvil y la pantalla de perfil lo avisaba. Se cambia porque los módulos de imagen vienen dentro de Expo Go: no hace falta un instalable.
  - La web reduce la foto con un `<canvas>`, que no existe en React Native: se hace con `expo-image-manipulator`, con las mismas medidas (640 px, JPEG al 82 %) para que la foto pese igual venga de donde venga.
  - El recorte lo hace el sistema (`allowsEditing` con aspecto 1:1); en iOS el aspecto es siempre cuadrado, así que se usa ese también en Android.
- **Solución:**
  - `utils/elegir-foto.ts` (permiso, galería o cámara frontal, reducción y base64 con el límite del modelo) y los tres botones en Mi perfil; la foto va en el mismo guardado que el resto del perfil.
  - Plugin de `expo-image-picker` en `app.json` con los textos de permisos. Probado en el navegador contra una API local; la galería y la cámara reales, en el teléfono.

# Mínimo 2

Encargo del enunciado para Diego (G3): "Implementar tests end-to-end i tests de contracte, i integrar-ne
l'execució a les pipelines de CI/CD". Card: [H13](https://github.com/mariacazorla/STUDUDATE---BACKEND/issues/16). Las mismas entradas están en [AI_LOG_M2.md](AI_LOG_M2.md).

### 1. Qué pide el Mínimo 2 y qué ficheros tocar

- **Pregunta:** qué le pide el enunciado a Diego y qué ficheros habría que tocar, como punto de control.
- **Prompt:** (con el PDF del enunciado adjunto) «Vale, ha empezado el segundo mínimo, que consiste en hacer solo lo que me han pedido a mí, Diego, del grupo 3. Por ahora solo analicemos qué me piden hacer a mí, qué ficheros hay que tocar, a modo de punto de control.»
- **Incoherencias:** el backend no tenía ningún test ni librería de tests, y el contrato entre backend y frontend solo existía como texto en los LOGS.md.
- **Solución:** primer análisis de los dos repos (backend Express sin tests; frontend con 7 tests unitarios que simulan `fetch`) y una propuesta inicial con Pact para el contrato y Playwright para los E2E, sin tocar código.

### 2. Teoría de testing, alcance y "a la antigua"

- **Pregunta:** qué es un test de contrato, por qué Pact, qué teoría de testing aplicamos y qué alcance es razonable.
- **Prompt:** «Tengo dudas, ¿qué es un test de contrato, y por qué usar Pact? Vale, ahora te explico la situación. Esto es un entregable de clase, pero también lo hecho tiene que estar integrado dentro del proyecto final de Studate, entonces sí meteremos el Gherkin dentro del GitHub Projects que tenemos. No podemos usar en esta ocasión Playwright porque la idea es que lo entregable lo puedan validar y testear mis profesores, que son de la vieja escuela, así que hay que hacer los tests a la antigua. Creo yo que podemos definir este ejercicio en dos partes, la parte de testing y la parte de CI/CD, ¿me equivoco? Necesito que me expliques un poco de teoría de testing, para ver qué buscamos aplicar. También los profesores buscan que no usemos la IA, como mucho para consultar, lo que estoy haciendo ahora. Eso significa que lo que vayamos a hacer se debería de poder hacer dentro de dos horas de trabajo humano, es decir, tampoco nos pongamos locos a hacer cosas. Se podría decir que lo que tenemos que hacer es una muestra y ya en el proyecto final metemos todo lo aprendido a nivel general. Analiza todo esto.»
- **Incoherencias:** la propuesta inicial usaba Playwright, que necesita navegadores; se descarta porque los profesores tienen que poder ejecutarlo con `npm test`.
- **Solución:** explicación de la pirámide de tests, caja negra, AAA, aislamiento y dobles de test, contrato desde el consumidor y desde el proveedor, y CI frente a CD. Los E2E pasan a ser de la API (Supertest y Vitest, sin navegador).

### 3. El enunciado manda y una sola card

- **Pregunta:** cómo trabajar si se puede usar la IA, qué es lo obligatorio y qué cambia en el alcance.
- **Prompt:** «A ver, sí podemos usar IA. Lo que haré será pedirte que me muestres los fragmentos de código a añadir y yo los validaré y lo añades. Además, por favor, vuélvete a leer el entregable del segon mínim, el PDF, y guárdate a fuego lo que tengo que hacer. Hay que aplicar test de contrato y se tiene que crear una SOLA card de Gherkin. Por favor, ten esto clarísimo, esto es el rey de todo. Ahora que sabes que voy a usar la IA, podemos hacer más cosas, pero más que hacer más, busco hacer las cosas bien hechas. Analiza esto y guarda el propósito de este mínim 2 a fuego para este repositorio, que es el del PDF. Otra cosa es las matizaciones que yo te diga, pero lo del PDF va a misa.»
- **Incoherencias:** el prompt pone el acento en el contrato, pero el enunciado pide también los tests end-to-end: no se pueden quedar fuera.
- **Solución:** el encargo literal queda guardado como regla del Mínimo 2: E2E, contrato y su ejecución en la CI/CD, con una sola card Gherkin. Se vuelve a Pact por ser el contrato de verdad (desde el consumidor) y cada fragmento de código se enseña antes de escribirlo.

### 4. Qué es Pact y su flujo

- **Pregunta:** cómo funciona Pact, cuál es su flujo y cómo se valida.
- **Prompt:** «Que quede clara una cosa: en este mínimo 2 nada se despliega a la máquina del servidor, así que esa parte nos la ahorramos por ahora, pero sí la haremos para el proyecto final. Mira, si algo creo yo el Gherkin o como se llame, pero aun así deberías de tener acceso tú mismo. Necesito que me expliques mejor cómo funciona lo de Pact, cuál es su flujo, cómo lo puedo validar yo, a nivel teórico para entenderlo. Luego de entender bien esto me harás el plan de acción.»
- **Incoherencias:** ninguna importante. Se comprueba que el `gh` local tiene acceso al GitHub Project y se mira el formato de las cards H1 a H12.
- **Solución:** explicación del consumidor y el proveedor, las interacciones, los matchers, los provider states, el fichero de contrato, cómo pasa de un repo a otro y tres sabotajes para comprobar que funciona.

### 5. Por qué no un Pact Broker ahora

- **Pregunta:** qué esfuerzo supone usar un Pact Broker desde ya.
- **Prompt:** «¿Y por qué no usamos el Pact Broker desde ya, qué esfuerzo extra supone usar esto desde ya? Justifícamelo. Quiero tener bien claro el alcance de lo que vamos a hacer antes de meternos a esto.»
- **Incoherencias:** un broker propio tendría que estar en una dirección pública (el servidor ea3), y en este mínimo no se despliega nada; lo que más aporta un broker (`can-i-deploy` antes de desplegar) también depende del despliegue.
- **Solución:** la única opción realista sería PactFlow (plan gratuito), con una cuenta externa, secretos en los dos repos, versionado y un webhook: unas 2 o 3 horas más. Se decide una copia del contrato en `pacts/` del backend y una comprobación en la CI del frontend de que está al día. El broker queda para el proyecto final.

### 6. Plan de acción y card H13

- **Pregunta:** el plan de acción completo, la card y cómo seguir el avance.
- **Prompts:**
  - «Vale, ahora sí me lo has justificado. Ya miraremos si nos vale la pena la versión completa para el proyecto final, no ahora. Vale, ahora sí, elabórame el plan de acción.»
  - «Claro que la gente usa Windows, el raro soy yo. Del H13 quita la parte de tareas y ya está. Sube la card y muéstrame qué vas a añadir en el paso 2. ¿Sabes qué? Quiero un md de este plan de acción para saber en cada momento en qué punto nos encontramos, además así evitarás que te desvíes del objetivo también. Crea una carpeta llamada docs para ello y ahí pon ese md.»
- **Incoherencias:** ninguna importante.
- **Solución:** card H13 (issue #16) con la historia de usuario y cinco escenarios Gherkin, en el Project como "In progress"; el plan en seis pasos en `docs/PLAN-minim2.md`, fuera de los repos; versiones con al menos un mes publicadas (Pact 17.1.4, Supertest 7.3.2, Vitest 5.1.2).

### 7. Tests end-to-end del backend (`feat/e2e-tests`)

- **Pregunta:** cómo montar la base de tests y los E2E de la API, y llevarlos a la CI.
- **Prompts:**
  - «Mira, yo no sé si los profesores usan Windows, esto debería de funcionar tanto para Windows como para Linux. Vale, tienes mi OK, procede con esto.»
  - «Vale, hazme ese arreglo que me has recomendado y pon todo a develop, así yo lo despliego y miramos cómo funciona esto antes de continuar con el paso 3.»
  - «¿Sabes qué? Haz tú mismo el push, que a veces me olvido que puedes hacerlo.»
- **Incoherencias:**
  - La app de Express se montaba dentro de `server.ts`, al conectar con MongoDB: para testearla sin arrancar el servidor hay que separarla en `app.ts`. El comentario de Swagger de `/ping` se va con ella, y `swagger.ts` tiene que leer `app.ts`.
  - Vite avisaba de que la configuración en ESM no encaja en un paquete CommonJS: la configuración pasa a `vitest.config.mts`.
  - Las variables de entorno no pueden ir en el script de npm (`VAR=x` no funciona en Windows): van en la configuración de Vitest.
- **Solución:** `src/app.ts`, `test/helpers/db.ts` con el seguro de `_test`, los E2E del recorrido del match y de permisos, `--reporter=verbose` para que se lea cada paso, y el job "Tests end-to-end y de contrato" con `mongo:8`, del que depende la imagen.

### 8. Contrato del frontend (`feat/contract-tests`)

- **Pregunta:** cómo escribir el contrato del lado del consumidor en `packages/shared`.
- **Prompts:**
  - «Hazlo tú, actívalo. Mira, mejor continuamos con el paso 3 y luego con lo nuevo miramos cómo ha ido, ¿te parece?»
  - «Activa también el CI del repo del frontend. Vale, procede con esto, impleméntalo.»
- **Incoherencias:**
  - GitHub Actions estaba desactivado en los dos repos: el primer push no lanzó ninguna CI. Se activa en los dos.
  - Pact avisaba en cada test de que pasaba el fichero del formato V3 al V4, aunque el fichero final sale bien: `logLevel: 'error'` para que la salida de `npm test` se lea.
- **Solución:** un único fichero con 4 interacciones (login web con la cookie `HttpOnly`, login del móvil, login incorrecto y `GET /users/me`) que llaman a los servicios reales configurados como la web y como el móvil. Comprobado que el contrato sale idéntico en dos ejecuciones y que cambiar la ruta del login hace fallar los 3 tests de login.

### 9. Verificación en el backend (`feat/contract-tests`)

- **Pregunta:** cómo verifica el backend el contrato contra la API de verdad.
- **Prompts:**
  - «Vale, muéstrame el código que propones implementar del paso 4.»
  - «Vale, me parece bien, procede con esto.»
- **Incoherencias:** el token del contrato es inventado y la API lo rechazaría: un filtro de peticiones lo cambia por uno real de Laia, firmado como lo firma el login. El verificador necesita una URL, así que la API se arranca en un puerto libre que elige el sistema.
- **Solución:** `test/contract/studate-frontend.pact.test.ts` con el provider state y el filtro, la copia del contrato en `pacts/`, los scripts `test:e2e` y `test:contract` y `PACT_DO_NOT_TRACK` en la CI. Sabotaje `token` → `accessToken`: falla solo la interacción del login web.

### 10. CI del frontend y legibilidad (`ci/contract-sync`, `fix/contract-legible`)

- **Pregunta:** cómo comprobar en la CI que el backend verifica la misma versión del contrato, y cómo hacer legibles los fallos.
- **Prompts:**
  - «Sí, que las cosas sean legibles para las personas. Ahora sí, propónme qué vamos a implementar en el paso 5.»
  - «Vale, procede con lo acordado, que es lo que me acabas de mostrar. Procede.»
- **Incoherencias:** cuando falla la verificación, Pact lanza un error cuyo mensaje es un JSON larguísimo. Copiar el contrato desde Windows puede cambiar los saltos de línea y dar un falso rojo.
- **Solución:** en el backend, un resumen legible con la interacción que falla y el motivo. En el frontend, el contrato como artefacto (`contrato-pact`) y el job "Contrato al día en el backend", que compara con `jq -S` la carpeta `pacts/` de la rama equivalente del backend; la imagen de la web depende de él. El repo del backend sale de la variable `BACKEND_REPO`. Probado en local en tres casos (igual, cambiado y sin fichero).

### 11. Documentación (`docs/minim2`)

- **Pregunta:** cómo documentar lo hecho para poder validarlo siguiendo la documentación.
- **Prompts:**
  - «Vale, me parece bien tu propuesta a añadir dentro del paso 6. Dime cómo harás la documentación, yo misma la seguiré y así validaré todo lo hecho hoy.»
  - «Vale, me parece bien. Aun así me gustaría un resumen al final de los comandos que yo debería de ejecutar para validar esto, así voy al grano y no tengo que ir buscando entre esta documentación. Procede con esto.»
- **Incoherencias:** el README del backend decía que no había tests automáticos, y su estructura y el recorrido de una petición nombraban `server.ts` donde ahora está `app.ts`.
- **Solución:** apartado "Tests" en el README del backend (antes de ejecutarlos, comandos, qué prueba cada test, el sabotaje, cómo copiar el contrato en Windows y en Linux, la CI y los límites) y "Tests de contrato con la API" en el del frontend; CONTRIBUTING, LOGS (tareas, Contrato y bitácora) y este AI_LOG. En la CI del frontend, la diferencia del contrato con etiquetas que dicen qué es cada lado.
