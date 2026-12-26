import { test as base, expect, type APIResponse } from '@playwright/test';
import { filterUserId } from '../../data/api/posts.data';

type PostsFixtures = {
    actualPosts: readonly unknown[];
    filteredPosts: readonly unknown[];
};

async function getPostsFromResponse(response: APIResponse): Promise<readonly unknown[]> {

    expect(response.status()).toBe(200);

    const posts: unknown = await response.json();

    if (!Array.isArray(posts)) {

        throw new Error('Expected the posts response to be an array');
    }

    return posts;

}

export const test = base.extend<PostsFixtures>({

    actualPosts: async ({ request }, use) => {

        const response = await request.get('/posts');

        const actualPosts = await getPostsFromResponse(response);

        await use(actualPosts);

    },

    filteredPosts: async ({ request }, use) => {

        const response = await request.get('/posts', {
            params: {
                userId: filterUserId
            }
        });

        const filteredPosts = await getPostsFromResponse(response);

        await use(filteredPosts);

    },
});

export { expect };