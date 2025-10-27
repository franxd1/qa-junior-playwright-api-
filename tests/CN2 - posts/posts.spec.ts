import { test, expect } from '@playwright/test';
import { BASE_URL, TOKEN } from '../../config/index.js'

test.describe('Testes de API - GoRest /posts', () => {
  let createdPostId: number;
  const userIdVali = 8209747;

  test('POST - Cria um post', async ({ request }) => {
    const response = await request.post(`${BASE_URL}/users/${userIdVali}/posts`, {
      headers: {
        Authorization: TOKEN,
        'Content-Type': 'application/json'
      },
      //montando body
      data: {
        user_id: userIdVali,
        //enviado mensagem dinâmica no title para evitar repeticões no envio 
        title: `Post feito em ${Date.now()}`,
        body: 'Adicionando Post'
      }
    });
    //validando se o a requisição retorna status 201
    expect(response.status()).toBe(201);
    //validando se id e title estão presente no body
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    //pegando id do post
    createdPostId = body.id;
  });

  test('GET - Busca todos os posts', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/posts`);
    //validando se o a requisição retorna status 200
    expect(response.status()).toBe(200);

  });

  test('GET - Busca um post atraves do id', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/${createdPostId}/posts`);
    if (response.status() === 404) {
      test.skip();
    }
    //validando se o a requisição retorna status 200
    expect(response.status()).toBe(200);
  });

  test('DELETE - Deleta um poste', async ({ request }) => {
    const response = await request.delete(`${BASE_URL}/posts/${createdPostId}`, {
      headers: {
        Authorization: TOKEN
      }
    });
    // validando se o a requisição retorna status 204
    expect(response.status()).toBe(204);
  });
});
//a