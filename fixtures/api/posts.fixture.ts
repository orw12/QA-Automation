import { test as base, expect, type APIResponse } from '@playwright/test';
import { filterUserId, newPost } from '../../data/api/posts.data';

type PostsFixtures = {
    actualPosts: readonly unknown[];
    filteredPosts: readonly unknown[];
    createPostResponse: APIResponse;
    createdPost: object;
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

    createPostResponse: async ({ request }, use) => {

        const response = await request.post('/posts', {
            data: newPost
        });

        await use(response);

    },

    createdPost: async ({ createPostResponse }, use) => {

        const actualPost: unknown = await createPostResponse.json();

        if (
            typeof actualPost !== 'object' ||
            actualPost === null ||
            Array.isArray(actualPost)
        ) {
            throw new Error('Expected the created post to be an object');
        }

        await use(actualPost);

    },

});

export { expect };