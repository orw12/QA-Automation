import { test as base, expect } from '@playwright/test';

type PostsFixtures = {
    actualPosts: readonly unknown[];
};

export const test = base.extend<PostsFixtures>({

    actualPosts: async ({ request }, use) => {

        const response = await request.get('/posts');

        expect(response.status()).toBe(200);

        const actualPosts: unknown = await response.json();

        if (!Array.isArray(actualPosts)) {

            throw new Error('Expected the posts response to be an array');
        }

        await use(actualPosts);

    },

});

export { expect };