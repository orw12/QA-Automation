

type DynamicLoadingScenario = {
    readonly scenarioNumber: 1 | 2;
    readonly description: string;
    readonly initialStateTestId: string;
    readonly completionStateTestId: string;
};

export const dynamicLoadingScenarios: readonly DynamicLoadingScenario[] = [
    {
        scenarioNumber: 1,
        description: 'Hidden Element',
        initialStateTestId: 'DL-001',
        completionStateTestId: 'DL-004'

    },
    {
        scenarioNumber: 2,
        description: 'Dynamically Rendered Element',
        initialStateTestId: 'DL-005',
        completionStateTestId: 'DL-008'
    }
];