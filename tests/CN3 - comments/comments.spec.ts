import { test, expect } from '@playwright/test';
import { BASE_URL } from '../../config/index.js'
import { TOKEN } from '../../config/index.js'

test.describe.serial('Testes de API - GoRest /comments', () => {
    let createdcommentId: number;

    test('GET - Retorna todos os comentarios', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/comments`);
        //validando se o a requisição retorna status 200
        expect(response.status()).toBe(200);
    });

    test('POST - Cria um novo comentario', async ({ request }) => {
        //busco um postId atraves do get posts que retora todos os posts
        const resIdPost = await request.get(`${BASE_URL}/posts`);
        //recebo o respose em resIdPost
        const bodyIdPost = await resIdPost.json()
        //no response body pego o post_id do primeiro item do array 
        const post_id = bodyIdPost[0].id;

        const response = await request.post(`${BASE_URL}/comments`, {
            headers: {
                Authorization: TOKEN,
                'Content-Type': 'application/json'
            },
            data: {
                post_id: `${post_id}`,
                name: `Tester`,
                email: 'TesterFA@gmail.com',
                body: 'Comentário de exemplo. '
            }
        });
        //validando se o a requisição retorna status 201
        expect(response.status()).toBe(201);
        //validando se os campos id,post_id,name,email e body estão no body do response
        const body = await response.json();
        expect(body).toHaveProperty('id');
        expect(body).toHaveProperty('post_id');
        expect(body).toHaveProperty('name');
        expect(body).toHaveProperty('email');
        expect(body).toHaveProperty('body');
        //pegando o id do comentario
        createdcommentId = body.id;
    });

    test('PUT - Altera um comentario', async ({ request }) => {
        const response = await request.put(`${BASE_URL}/comments/${createdcommentId}`, {
            headers: {
                Authorization: TOKEN
            },
            data: {
                body: `Alterando Comentario`
            }
        });
        //validando se o a requisição retorna status 200
        expect(response.status()).toBe(200);
    });

    test('DELETE - Deleta um comentario', async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/comments/${createdcommentId}`, {
            headers: {
                Authorization: TOKEN
            }
        });
        //validando se o a requisição retorna status 204
        expect(response.status()).toBe(204);
    });
});
