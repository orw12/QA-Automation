
export const expectedTableCount = 2;
export const expectedRowCount = 4;
export const expectedColumnCount = 6;

export const expectedHeaders = [
    'Last Name',
    'First Name',
    'Email',
    'Due',
    'Web Site',
    'Action'
] as const;

export const expectedLastNamesAscending = [
    'Bach',
    'Conway',
    'Doe',
    'Smith'
] as const;

export const expectedLastNamesDescending = [
    'Smith',
    'Doe',
    'Conway',
    'Bach'
] as const;

export const expectedDueAmountsAscending = [
    50,
    50,
    51,
    100
] as const;

export const expectedDueAmountsDescending = [
    100,
    51,
    50,
    50
] as const;


export type TableRow = {
    readonly lastName: string;
    readonly firstName: string;
    readonly email: string;
    readonly due: number;
    readonly website: string;
}

export const expectedTableRows: readonly TableRow[] = [
    {
        lastName: 'Smith',
        firstName: 'John',
        email: 'jsmith@gmail.com',
        due: 50,
        website: 'http://www.jsmith.com'
    },
    {
        lastName: 'Bach',
        firstName: 'Frank',
        email: 'fbach@yahoo.com',
        due: 51,
        website: 'http://www.frank.com'
    },
    {
        lastName: 'Doe',
        firstName: 'Jason',
        email: 'jdoe@hotmail.com',
        due: 100,
        website: 'http://www.jdoe.com'
    },
    {
        lastName: 'Conway',
        firstName: 'Tim',
        email: 'tconway@earthlink.net',
        due: 50,
        website: 'http://www.timconway.com'
    },
];

type TableScenario = {
    readonly testId: string;
    readonly description: string;
    readonly tableNumber: 1 | 2;
}

export const tableScenarios: readonly TableScenario[] = [
    {
        testId: 'TABLE-006',
        description: 'Verify All Row Data in the First Table',
        tableNumber: 1
    },
    {
        testId: 'TABLE-007',
        description: 'Verify All Row Data in the Second Table',
        tableNumber: 2
    }
];

