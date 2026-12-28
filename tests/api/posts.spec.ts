import { test, expect } from '../../fixtures/api/posts.fixture';
import {
    expectedPost,
    expectedPostsCount,
    filterUserId,
    expectedUserPostsCount,
    nonExistentPostId,
    nonExistentUserId,
    newPost
} from '../../data/api/posts.data';

test('API-001 - Verify Successful Post Retrieval Status Code', async ({ request }) => {

    const response = await request.get(`/posts/${expectedPost.id}`);

    expect(response.status()).toBe(200);
});

test('API-002 - Verify Post Response Data', async ({ request }) => {

    const response = await request.get(`/posts/${expectedPost.id}`);

    expect(response.status()).toBe(200);

    const actualPost: unknown = await response.json();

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
            })
        );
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
            throw new Error('Invalid post: missing or non-numeric id');
        }

        postIds.push(post.id);
    }

    const uniquePostIds = new Set(postIds);

    expect(uniquePostIds.size).toBe(postIds.length);

});

test('API-008 - Verify Successful Filtered Posts Retrieval', async ({ request }) => {

    const response = await request.get('/posts', {
        params: {
            userId: filterUserId
        }
    });

    expect(response.status()).toBe(200);
});

test('API-009 - Verify All Filtered Posts Belong to Requested User', async ({ filteredPosts }) => {

    expect(filteredPosts.length).toBeGreaterThan(0);

    for (const post of filteredPosts) {

        if (
            typeof post !== 'object' ||
            post === null ||
            !('userId' in post) ||
            typeof post.userId !== 'number'
        ) {
            throw new Error('Invalid post: missing or non-numeric userId');
        }

        expect(post.userId).toBe(filterUserId);
    }
});

test('API-010 - Verify Filtered Posts Count', async ({ filteredPosts }) => {

    expect(filteredPosts.length).toBe(expectedUserPostsCount);

});

test('API-011 - Verify Non-Existent Post Returns 404', async ({ request }) => {

    const response = await request.get(`/posts/${nonExistentPostId}`);

    expect(response.status()).toBe(404);

});

test('API-012 - Verify Non-Existent User Returns Empty Posts Array', async ({ request }) => {

    const response = await request.get('/posts', {
        params: {
            userId: nonExistentUserId
        }
    });

    expect(response.status()).toBe(200);

    const actualPosts: unknown = await response.json();

    expect(actualPosts).toEqual([]);

});

test('API-013 - Verify that creating a new post returns status code 201', async ({ createPostResponse }) => {

    expect(createPostResponse.status()).toBe(201);

});

test('API-014 - Verify that the created post contains the submitted data', async ({ createdPost }) => {

    expect(createdPost).toMatchObject(newPost);

});

test('API-015 - Verify that the created post has a valid positive integer ID', async ({ createdPost }) => {

    if (
        !('id' in createdPost) ||
        typeof createdPost.id !== 'number'
    ) {
        throw new Error('Expected the created post to contain a numeric ID');
    }

    expect(Number.isInteger(createdPost.id)).toBe(true);
    expect(createdPost.id).toBeGreaterThan(0);

});