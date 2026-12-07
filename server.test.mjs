import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { randomBytes } from 'node:crypto';
import { createArtVintServer } from './server.mjs';

const randomTestPassword = () => `Aa!9${randomBytes(16).toString('hex')}`;

test('US-02: registration and one-time email activation enable a new account to log in', async t => {
  const messages = [];
  const activations = [];
  const adminPassword = randomTestPassword();
  const accountPassword = randomTestPassword();
  const wrongPassword = randomTestPassword();
  const resetPassword = randomTestPassword();
  const server = await createArtVintServer({
    admin: { email: 'admin@example.com', password: adminPassword },
    sendActivation: async (email, link) => activations.push({ email, link }),
    sendReset: async (email, link) => messages.push({ email, link })
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;

  async function request(path, body, cookie, method = body === undefined ? 'GET' : 'POST') {
    const headers = cookie ? { cookie } : {};
    const options = body === undefined ? { headers, method } : {
      method,
      headers: { ...headers, 'Content-Type': 'application/json', Origin: origin },
      body: JSON.stringify(body)
    };
    const response = await fetch(origin + path, options);
    return {
      status: response.status,
      cookie: response.headers.get('set-cookie')?.split(';')[0],
      body: await response.json()
    };
  }

  const account = { handle: '@test', name: 'Test', email: 'test@example.com', password: accountPassword };
  assert.equal((await request('/api/accounts', { ...account, name: '' })).status, 400);
  assert.equal((await request('/api/accounts', { ...account, name: 'x'.repeat(121) })).status, 400);
  assert.equal((await request('/api/accounts', { ...account, password: 'Aa!9' + 'x'.repeat(125) })).status, 400);
  assert.equal((await request('/api/accounts', { ...account, email: '' })).status, 400);
  assert.equal((await request('/api/demo/login', { handle: '@admin' })).status, 404);
  const page = await fetch(origin);
  assert.match(await page.text(), /<meta name="artvint-api"/);
  const privacyPage = await fetch(origin + '/privacy');
  assert.equal(privacyPage.status, 200);
  assert.match(await privacyPage.text(), /Informacja o danych i prywatności/);
  assert.equal((await request('/api/register', { ...account, role: 'Administrator' })).status, 400);
  const registration = await request('/api/accounts', account);
  assert.equal(registration.status, 201);
  assert.equal(registration.cookie, undefined);
  assert.equal((await request('/api/login', account)).status, 403);
  const firstLink = new URL(activations[0].link);
  assert.equal(activations[0].email, account.email);
  assert.equal(firstLink.pathname, '/activate-account');
  assert.match(await (await fetch(firstLink)).text(), /Aktywacja konta/);
  const tokenFrom = link => new URLSearchParams(new URL(link).hash.slice(1)).get('token');
  assert.equal((await request('/api/accounts/resend-activation', { email: account.email })).status, 200);
  assert.equal((await request('/api/accounts/activate', { token: tokenFrom(firstLink) })).status, 400);
  const activation = { token: tokenFrom(activations[1].link) };
  assert.equal((await request('/api/accounts/activate', activation)).status, 200);
  assert.equal((await request('/api/accounts/activate', activation)).status, 400);
  const session = await request('/api/login', account);
  assert.equal(session.body.user.role, 'Użytkownik');
  assert.equal((await request('/api/session', undefined, session.cookie)).body.user.handle, account.handle);
  assert.equal((await request('/api/admin/accounts', undefined, session.cookie)).status, 403);
  assert.equal((await request('/api/accounts/@test')).status, 403);
  assert.equal((await request('/api/accounts/@test', undefined, session.cookie)).body.user.name, 'Test');
  assert.equal((await request('/api/accounts/@test', { name: 'Nowa nazwa' }, session.cookie, 'PUT')).body.user.name, 'Nowa nazwa');
  assert.equal((await request('/api/accounts/@test', { name: 'Test', role: 'Administrator' }, session.cookie, 'PUT')).status, 400);
  assert.equal((await request('/api/accounts/@admin', { name: 'Test' }, session.cookie, 'PUT')).status, 403);
  assert.equal((await request('/api/accounts/@test', undefined, session.cookie, 'DELETE')).status, 403);
  assert.equal((await request('/api/login', { ...account, password: wrongPassword })).status, 401);

  const missing = await request('/api/password/reset-request', { email: 'missing@example.com' });
  const result = await request('/api/password/reset-request', { email: 'TEST@example.com' });
  assert.deepEqual(result.body, missing.body);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].email, account.email);
  const link = new URL(messages[0].link);
  assert.equal(link.origin, origin);
  assert.equal(link.pathname, '/reset-password');
  assert.equal(link.search, '');
  const resetPage = await fetch(link);
  assert.equal(resetPage.status, 200);
  assert.match(await resetPage.text(), /Ustaw nowe hasło/);
  assert.equal(resetPage.headers.get('cache-control'), 'no-store');
  const token = new URLSearchParams(link.hash.slice(1)).get('token');
  assert.match(token, /^[a-f0-9]{64}$/);
  assert.ok(!JSON.stringify(result.body).includes(token));
  const reset = { token, password: resetPassword };
  assert.equal((await request('/api/password/reset', { ...reset, token: 'invalid' })).status, 400);
  assert.equal((await request('/api/password/reset', reset)).status, 200);
  assert.equal((await request('/api/password/reset', reset)).status, 400);
  assert.equal((await request('/api/session', undefined, session.cookie)).body.user, null);
  assert.equal((await request('/api/login', account)).status, 401);
  const loggedIn = await request('/api/login', { ...account, password: reset.password });
  assert.equal(loggedIn.status, 200);

  const admin = await request('/api/login', { email: 'admin@example.com', password: adminPassword });
  assert.equal(admin.body.user.role, 'Administrator');
  assert.equal((await request('/api/accounts', undefined, admin.cookie)).body.accounts.length, 2);
  assert.equal((await request('/api/admin/block-email', { email: account.email, blocked: true }, admin.cookie, 'PUT')).status, 200);
  assert.equal((await request('/api/session', undefined, loggedIn.cookie)).body.user, null);
  assert.equal((await request('/api/accounts/@test', undefined, admin.cookie, 'DELETE')).status, 200);
  assert.equal((await request('/api/accounts/@test', undefined, admin.cookie)).status, 404);
  assert.equal((await request('/api/register', account)).status, 403);
  assert.equal((await request('/api/admin/block-email', { email: account.email, blocked: false }, admin.cookie)).status, 200);
  assert.equal((await request('/api/register', account)).status, 201);
});

test('registered accounts can chat without exposing conversations to other accounts', async t => {
  const links = new Map();
  const adminPassword = randomTestPassword();
  const server = await createArtVintServer({
    admin: { email: 'admin@example.com', password: adminPassword },
    enableDemoLogin: true,
    sendActivation: async (email, link) => links.set(email, link)
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  const page = await (await fetch(origin)).text();
  assert.match(page, /name="artvint-api" content="enabled"/);
  assert.match(page, /name="artvint-demo-login" content="enabled"/);
  assert.match(page, /id="demo-login-options"/);
  assert.doesNotMatch(page, /id="login-role"/);
  assert.match(page, /const initialArtworks = \[\];/);
  assert.match(page, /const initialArtistProfiles = \{\};/);
  async function post(path, body) {
    return fetch(origin + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
  }
  const demoLogin = await post('/api/demo/login', { handle: '@admin' });
  assert.equal(demoLogin.status, 200);
  assert.equal((await demoLogin.json()).demo, true);
  const demoCookie = demoLogin.headers.getSetCookie()[0].split(';')[0];
  const demoList = await fetch(origin + '/api/accounts', { headers: { cookie: demoCookie } });
  assert.equal((await demoList.json()).accounts.length, 4);
  const cookies = new Map();
  const admin = await post('/api/login', { email: 'admin@example.com', password: adminPassword });
  assert.equal(admin.status, 200);
  cookies.set('@admin', admin.headers.get('set-cookie').split(';')[0]);
  const accountList = await fetch(origin + '/api/accounts', { headers: { cookie: cookies.get('@admin') } });
  assert.deepEqual((await accountList.json()).accounts.map(account => account.handle), ['@admin']);
  for (const handle of ['@buyer', '@artist', '@other']) {
    const email = handle.slice(1) + '@example.com';
    const password = randomTestPassword();
    assert.equal((await post('/api/accounts', { handle, name: handle, email, password })).status, 201);
    const link = new URL(links.get(email));
    const token = new URLSearchParams(link.hash.slice(1)).get('token');
    assert.equal((await post('/api/accounts/activate', { token })).status, 200);
    const response = await post('/api/login', { email, password });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).user.role, 'Użytkownik');
    cookies.set(handle, response.headers.get('set-cookie').split(';')[0]);
  }
  async function chat(path, handle, body) {
    const headers = { cookie: cookies.get(handle) || '' };
    const options = body ? {
      method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    } : { headers };
    return fetch(origin + '/api/chat/' + path, options);
  }
  const buyer = '@buyer';
  const artist = '@artist';
  const third = '@other';
  assert.equal((await chat('threads')).status, 401);
  assert.equal((await chat('messages', buyer, { handle: artist, text: '   ' })).status, 400);
  assert.equal((await chat('messages', buyer, { handle: artist, text: 'Zapytanie o obraz', context: 'Na wymiar' })).status, 201);
  const received = await chat('messages?partner=' + buyer, artist);
  assert.equal((await received.json()).messages[0].sender, buyer);
  assert.equal((await chat('messages', artist, { handle: buyer, text: 'Odpowiedź artysty' })).status, 201);
  const buyerThread = await (await chat('messages?partner=' + artist, buyer)).json();
  assert.deepEqual(buyerThread.messages.map(message => message.text), ['Zapytanie o obraz', 'Odpowiedź artysty']);
  const otherThread = await (await chat('messages?partner=' + artist, third)).json();
  assert.deepEqual(otherThread.messages, []);
  assert.equal((await (await chat('threads', third)).json()).threads.length, 0);
  assert.equal((await (await chat('threads', '@admin')).json()).threads.length, 0);
});


test('demo login is absent by default and HTTPS sessions receive Secure cookies behind a trusted proxy', async t => {
  const adminPassword = randomTestPassword();
  const server = await createArtVintServer({
    admin: { email: 'admin@example.com', password: adminPassword },
    trustProxy: true
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  const page = await (await fetch(origin)).text();
  assert.match(page, /name="artvint-demo-login" content="disabled"/);
  const demo = await fetch(origin + '/api/demo/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ handle: '@admin' })
  });
  assert.equal(demo.status, 404);

  const login = await fetch(origin + '/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Forwarded-Proto': 'https' },
    body: JSON.stringify({ email: 'admin@example.com', password: adminPassword })
  });
  assert.equal(login.status, 200);
  assert.match(login.headers.get('set-cookie') || '', /; Secure(?:;|$)/);
  assert.match(login.headers.get('set-cookie') || '', /HttpOnly/);
  assert.match(login.headers.get('set-cookie') || '', /SameSite=Lax/);
});


test('US-05: a blocked account receives a clear message only after the correct password is verified', async t => {
  const activationLinks = [];
  const adminPassword = randomTestPassword();
  const userPassword = randomTestPassword();
  const server = await createArtVintServer({
    admin: { email: 'admin@example.com', password: adminPassword },
    sendActivation: async (email, link) => activationLinks.push({ email, link })
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;

  async function post(path, body, cookie) {
    const headers = { 'Content-Type': 'application/json', Origin: origin };
    if (cookie) headers.cookie = cookie;
    const response = await fetch(origin + path, { method: 'POST', headers, body: JSON.stringify(body) });
    return { status: response.status, cookie: response.headers.get('set-cookie')?.split(';')[0], body: await response.json() };
  }
  async function put(path, body, cookie) {
    const response = await fetch(origin + path, {
      method: 'PUT', headers: { 'Content-Type': 'application/json', Origin: origin, cookie }, body: JSON.stringify(body)
    });
    return { status: response.status, body: await response.json() };
  }

  const account = { handle: '@zablokowany', name: 'Test blokady', email: 'blocked@example.com', password: userPassword };
  assert.equal((await post('/api/accounts', account)).status, 201);
  const token = new URLSearchParams(new URL(activationLinks[0].link).hash.slice(1)).get('token');
  assert.equal((await post('/api/accounts/activate', { token })).status, 200);
  const admin = await post('/api/login', { email: 'admin@example.com', password: adminPassword });
  assert.equal(admin.status, 200);
  assert.equal((await put('/api/admin/block-email', { email: account.email, blocked: true }, admin.cookie)).status, 200);

  const blockedLogin = await post('/api/login', { email: account.email, password: userPassword });
  assert.equal(blockedLogin.status, 403);
  assert.match(blockedLogin.body.error, /konto zostało zablokowane/i);
  assert.match(blockedLogin.body.error, /skontaktuj się z administracją/i);
  assert.equal(blockedLogin.cookie, undefined);

  const wrongPassword = await post('/api/login', { email: account.email, password: randomTestPassword() });
  assert.equal(wrongPassword.status, 401);
  assert.doesNotMatch(wrongPassword.body.error, /zablokowane/i);
});
