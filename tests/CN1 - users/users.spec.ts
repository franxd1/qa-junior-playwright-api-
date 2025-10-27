import { test, expect } from '@playwright/test';
import { BASE_URL } from '../../config/index.js'
import { TOKEN } from '../../config/index.js'


test.describe.serial('Testes de API - GoRest /User', () => {
    let createdUserId: number;

    test('GET - Retorna todos os usuarios', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users`);
        //validando se o a requisição retorna status 200
        expect(response.status()).toBe(200);
    });

    test('POST - Cria um novo usuario', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/users`, {
            headers: {
                Authorization: TOKEN,
                'Content-Type': 'application/json'
            },
            //montando body 
            data: {
                name: `Tester Um`,
                email: `Tester@gmail.com`,
                gender: 'male',
                status: 'active'

            }
        });
        //validando se o a requisição retorna status 201
        expect(response.status()).toBe(201);

        //validando se existe os campos id,name,email,gender e status no body
        const body = await response.json();
        expect(body).toHaveProperty('id');
        expect(body).toHaveProperty('name');
        expect(body).toHaveProperty('email');
        expect(body).toHaveProperty('gender');
        expect(body).toHaveProperty('status');
        //pegando o user_id
        createdUserId = body.id;
    });


    test('PUT - Altera dado de um usuario', async ({ request }) => {
        const response = await request.put(`${BASE_URL}/users/${createdUserId}`, {
            headers: {
                Authorization: TOKEN
            },
            data: {
                name: `Teste Dois`
            }
        });
        //validando se o a requisição retorna status 200
        expect(response.status()).toBe(200);
    });

    test('DELETE - Deleta um usuario', async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/users/${createdUserId}`, {
            headers: {
                Authorization: TOKEN
            }
        });
        //validando se o a requisição retorna status 204
        expect(response.status()).toBe(204);
    });
});
//A