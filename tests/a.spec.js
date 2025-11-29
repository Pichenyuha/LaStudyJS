import { test,expect } from '@playwright/test';

test('Неавторизованный может получить список статей', async ({ request }) => {
    const response = await request.get('https://realworld.qa.guru/api/articles');
    expect(response.status()).toBe(200);

});