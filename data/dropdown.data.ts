const option1 = { label: 'Option 1', value: '1' } as const;
const option2 = { label: 'Option 2', value: '2' } as const;

export const dropdownOptions = [option1, option2] as const;

export const dropdownSelectionSequence = [option1, option2, option1] as const;

export const expectedPlaceholderText = 'Please select an option';

export const expectedOptionLabels = [
  expectedPlaceholderText,
  option1.label,
  option2.label,
] as const;

export const dropdownSelectionScenarios = [
  { testId: 'DROPDOWN-003', option: option1 },
  { testId: 'DROPDOWN-004', option: option2 },
] as const;
