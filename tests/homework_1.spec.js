import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

const apiUrl = 'https://apichallenges.eviltester.com';
let token;

test.describe("Challenge", () => {

test.beforeAll (async ({ request }) => {
    const response = await request.post(`${apiUrl}/challenger`);
    const headers = response.headers();
    token = headers['x-challenger'];
    console.log(`https://apichallenges.herokuapp.com/gui/challenges/${token}`);
});

test('Пользователь может получить лист challenges', async ({ request }) => {
    
    const response = await request.get(`${apiUrl}/challenges`, {
headers:{
  'x-challenger': token
}
    });
    const body = await response.json();
    expect(body.challenges.length).toBe(59);
});

test('Пользователь может получить todo с id = 1', async ({ request }) => {
    
    const response = await request.get(`${apiUrl}/todos/1`, {
headers: {'x-challenger': token }
    });

const todo1 = {
    id: 1,
    title: 'scan paperwork',
    doneStatus: false,
    description: ''
  }
    const body = await response.json();
    expect(body.todos).toEqual([ todo1 ]);
});

test('Пользователь может создать сущность todo', async ({ request }) => {
    
    const todo2 = {
        title: 'super test',
        "doneStatus": false,
        description: 'descript'
      }

    const todo11 = {
        title: 'super test',
        "doneStatus": false,
        "id": 11,
        description: 'descript'
      }


    const response = await request.post(`${apiUrl}/todos`, {
        headers: {'x-challenger': token},
        data: todo2 
    });
    
    const body = await response.json();
    expect(body).toEqual(todo11);
    expect(response.status()).toBe(201);
});

test('Пользователь может обновить сущность todo', async ({ request }) => {
    
    const putTodoUpdate = 
        {
            "id": 1,
            "title": "updated title",
            "doneStatus": false,
            "description": "updated description"
        }


    const response = await request.put(`${apiUrl}/todos/1`, {
        headers: {'x-challenger': token},
        data: putTodoUpdate 
    });
    
    const body = await response.json();
    console.log(body);
    expect(response.status()).toBe(200);
});

test('Пользователь может удалить сущность todo', async ({ request }) => {
    
    const response = await request.delete(`${apiUrl}/todos/1`, {
        headers: {'x-challenger': token}
    });

    expect(response.status()).toBe(200);

    const response2 = await request.get(`${apiUrl}/todos/1`, {
        headers: {'x-challenger': token }
            });

            expect(response2.status()).toBe(404);
});

})