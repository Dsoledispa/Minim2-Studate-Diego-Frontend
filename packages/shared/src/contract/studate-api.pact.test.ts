import { MatchersV3, PactV3 } from '@pact-foundation/pact';
import { beforeEach, describe, expect, it } from 'vitest';

import { authService } from '../services/auth.service';
import { configureHttp, getAccessToken, setAccessToken } from '../services/http';
import type { RefreshTokenStore } from '../services/http';
import { userService } from '../services/user.service';
import { $user } from '../stores/session';

const { like, regex } = MatchersV3;

// Tests de contrato (Pact), lado del consumidor.
//
// Aquí el frontend dice qué espera de la API. Cada test declara una interacción (la petición que hace un
// servicio y la respuesta que necesita); Pact levanta un servidor falso que responde eso y el servicio
// REAL hace la petición contra él. Si el servicio pide otra ruta, otras cabeceras u otro body, el test falla.
//
// Si todo pasa, Pact escribe el contrato en pacts/studate-frontend-studate-api.json. Ese fichero se copia
// al backend, que lo verifica contra la API de verdad (ver el README).
//
// Solo se declara lo que el frontend usa, y con matchers: like('...') significa "un valor de este tipo",
// no ese valor exacto. Así el backend puede añadir campos sin romper el contrato, pero no quitar ni
// cambiar estos.

const pact = new PactV3({
  consumer: 'studate-frontend',
  provider: 'studate-api',
  dir: 'pacts',
  logLevel: 'error',
});

// Lo que el backend tiene que preparar antes de cada interacción (provider state)
const EXISTE_LAIA = 'existe la estudiante laia@example.com con la contraseña studate26';

const credenciales = { email: 'laia@example.com', password: 'studate26' };

// El usuario tal como lo usan las pantallas: los campos que se leen siempre
const usuario = {
  _id: like('6ab3f2fe9c500204a7d5f80b'),
  name: like('Laia Puig'),
  email: like('laia@example.com'),
  role: regex('^(user|admin)$', 'user'),
};

beforeEach(() => {
  setAccessToken(null);
  $user.set(null);
});

describe('Contrato studate-frontend -> studate-api', () => {
  it('login desde la web: 200 con el token y el usuario, y el refresh token en una cookie HttpOnly', async () => {
    pact
      .given(EXISTE_LAIA)
      .uponReceiving('un login correcto desde la web')
      .withRequest({
        method: 'POST',
        path: '/auth/login',
        headers: { 'Content-Type': 'application/json' },
        body: credenciales,
      })
      .willRespondWith({
        status: 200,
        headers: {
          'Set-Cookie': regex(
            '^refreshToken=[^;]+;.*HttpOnly.*$',
            'refreshToken=refresh-token; Path=/auth; HttpOnly; SameSite=Strict',
          ),
        },
        body: { token: like('access-token'), user: usuario },
      });

    await pact.executeTest(async (mockserver) => {
      // Igual que la web en main.tsx
      configureHttp({ apiUrl: mockserver.url, credentials: 'include' });

      const user = await authService.login(credenciales);

      expect(user.email).toBe('laia@example.com');
      expect(getAccessToken()).toBe('access-token');
      expect($user.get()?.email).toBe('laia@example.com');
    });
  });

  it('login desde el móvil (X-Client: movil): 200 con el token, el refresh token y el usuario', async () => {
    pact
      .given(EXISTE_LAIA)
      .uponReceiving('un login correcto desde la app del móvil')
      .withRequest({
        method: 'POST',
        path: '/auth/login',
        headers: { 'Content-Type': 'application/json', 'X-Client': 'movil' },
        body: credenciales,
      })
      .willRespondWith({
        status: 200,
        body: { token: like('access-token'), refreshToken: like('refresh-token'), user: usuario },
      });

    await pact.executeTest(async (mockserver) => {
      // El almacén del refresh token del móvil, en memoria para el test
      let guardado: string | null = null;
      const store: RefreshTokenStore = {
        get: async () => guardado,
        set: async (token) => {
          guardado = token;
        },
        clear: async () => {
          guardado = null;
        },
      };

      // Igual que la app del móvil en _layout.tsx
      configureHttp({ apiUrl: mockserver.url, headers: { 'X-Client': 'movil' }, refreshTokenStore: store });

      await authService.login(credenciales);

      expect(guardado).toBe('refresh-token');
      expect(getAccessToken()).toBe('access-token');
    });
  });

  it('login con la contraseña mal: 401 con un mensaje', async () => {
    pact
      .given(EXISTE_LAIA)
      .uponReceiving('un login con la contraseña incorrecta')
      .withRequest({
        method: 'POST',
        path: '/auth/login',
        headers: { 'Content-Type': 'application/json' },
        body: { email: 'laia@example.com', password: 'no-es-esta' },
      })
      .willRespondWith({
        status: 401,
        body: { message: like('Email o contraseña incorrectos') },
      });

    await pact.executeTest(async (mockserver) => {
      configureHttp({ apiUrl: mockserver.url, credentials: 'include' });

      // El servicio convierte el 401 en un ApiError con su status, que es lo que leen las pantallas
      await expect(authService.login({ email: 'laia@example.com', password: 'no-es-esta' })).rejects.toMatchObject({
        status: 401,
      });
      expect(getAccessToken()).toBeNull();
    });
  });

  it('GET /users/me con el token: 200 con el usuario', async () => {
    pact
      .given(EXISTE_LAIA)
      .uponReceiving('una petición de mi usuario con el token')
      .withRequest({
        method: 'GET',
        path: '/users/me',
        headers: { Authorization: regex('^Bearer .+$', 'Bearer access-token') },
      })
      .willRespondWith({
        status: 200,
        body: { user: usuario },
      });

    await pact.executeTest(async (mockserver) => {
      configureHttp({ apiUrl: mockserver.url, credentials: 'include' });
      setAccessToken('access-token');

      const user = await userService.getMe();

      expect(user.name).toBe('Laia Puig');
    });
  });
});
