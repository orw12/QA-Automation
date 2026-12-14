
type LoginCredentials = {
    readonly username: string;
    readonly password: string;
};

export const validCredentials: LoginCredentials = {
    username: 'tomsmith',
    password: 'SuperSecretPassword!'
};

type InvalidLoginCase = {
    readonly id: string;
    readonly description: string;
    readonly credentials: LoginCredentials;
    readonly expectedMessage: string;
};

export const invalidLoginCases: readonly InvalidLoginCase[] = [
    {
        id: 'LOGIN-002',
        description: 'Invalid username and invalid password',
        credentials: {
            username: '12345',
            password: '12345'
        },
        expectedMessage: 'Your username is invalid!'
    },
    {
        id: 'LOGIN-007',
        description: 'Valid username and invalid password',
        credentials: {
            username: validCredentials.username,
            password: '12345'
        },
        expectedMessage: 'Your password is invalid!'
    },
    {
        id: 'LOGIN-008',
        description: 'Invalid username and valid password',
        credentials: {
            username: '12345',
            password: validCredentials.password
        },
        expectedMessage: 'Your username is invalid!'
    },
    {
        id: 'LOGIN-009',
        description: 'Empty username and valid password',
        credentials: {
            username: '',
            password: validCredentials.password
        },
        expectedMessage: 'Your username is invalid!'
    },
    {
        id: 'LOGIN-010',
        description: 'Valid username and empty password',
        credentials: {
            username: validCredentials.username,
            password: ''
        },
        expectedMessage: 'Your password is invalid!'

    },
    {
        id: 'LOGIN-011',
        description: 'Empty username and empty password',
        credentials: {
            username: '',
            password: ''
        },
        expectedMessage: 'Your username is invalid!'
    }

];

export const loginSuccessMessage = 'You logged into a secure area!';

