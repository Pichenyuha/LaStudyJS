import { test,expect } from '@playwright/test';
import { faker } from '@faker-js/faker';


test('Пользователь может зарегестрироваться по логину и паролю', async ({ request }) => {

    const user = {
        user: {
            username: faker.internet.displayName(),
            email: faker.internet.email(),
            password: faker.internet.password(),
        }
    };
    
    const response = await request.post('https://realworld.qa.guru/api/users', {data: user});
    expect(response.status()).toBe(201);
    const body = await response.json();
    console.log(body);
    expect(body.user.username).toBe(user.user.username);


});