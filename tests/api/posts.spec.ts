import { test, expect } from '@playwright/test';
import { expectedPost } from '../../data/api/posts.data';

test('API-001 - Verify Successful Post Retrieval Status Code', async ({ request }) => {

    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
});

test('API-002 - Verify Post Response Data', async ({ request }) => {

    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);

    const actualPost = await response.json();

    expect(actualPost).toEqual(expectedPost);
});
