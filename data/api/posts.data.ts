export type Post = {
    readonly userId: number;
    readonly id: number;
    readonly title: string;
    readonly body: string;
};

export type CreatePostRequest = Omit<Post, 'id'>;

export const newPost: CreatePostRequest = {
    userId: 1,
    title: 'My First Post',
    body: 'Learning API Automation'
};

export const expectedPost: Post = {
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
};

export const expectedPostsCount = 100;
export const expectedUserPostsCount = 10;
export const filterUserId = 1;
export const nonExistentPostId = 999;
export const nonExistentUserId = 999;