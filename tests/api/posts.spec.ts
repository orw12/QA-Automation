import { test, expect } from '../../fixtures/api/posts.fixture';
import { expectedPost, expectedPostsCount } from '../../data/api/posts.data';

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

test('API-003 - Verify Posts Response Is Not Empty', async ({ actualPosts }) => {

    expect(actualPosts.length).toBeGreaterThan(0);

});

test('API-004 - Verify Total Posts Count', async ({ actualPosts }) => {

    expect(actualPosts.length).toBe(expectedPostsCount);

});

test('API-005 - Verify Required Fields in All Posts', async ({ actualPosts }) => {

    expect(actualPosts.length).toBeGreaterThan(0);

    for (const post of actualPosts) {

        expect(post).toHaveProperty('userId');
        expect(post).toHaveProperty('id');
        expect(post).toHaveProperty('title');
        expect(post).toHaveProperty('body');

    }
});

test('API-006 - Verify Data Types in All Posts', async ({ actualPosts }) => {

    expect(actualPosts.length).toBeGreaterThan(0);

    for (const post of actualPosts) {

        expect(post).toEqual(
            expect.objectContaining({
                userId: expect.any(Number),
                id: expect.any(Number),
                title: expect.any(String),
                body: expect.any(String),
            }));
    }

});

test('API-007 - Verify Unique Post IDs', async ({ actualPosts }) => {

    expect(actualPosts.length).toBeGreaterThan(0);

    const postIds: number[] = [];

    for (const post of actualPosts) {

        if (
            typeof post !== 'object' ||
            post === null ||
            !('id' in post) ||
            typeof post.id !== 'number'
        ) {
            throw new Error('Invalid post: missing or non-numeric ID');
        }

        postIds.push(post.id);
    }

    const uniquePostIds = new Set(postIds);

    expect(uniquePostIds.size).toBe(postIds.length);

});