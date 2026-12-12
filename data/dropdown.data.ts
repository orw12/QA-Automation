

export const dropdownOptions = [

 {label: 'Option 1', value: '1'},
 {label: 'Option 2', value: '2'}
 
] as const;

export const dropdownSelectionSequence = [

  dropdownOptions[0], 
  dropdownOptions[1], 
  dropdownOptions[0]

] as const;



