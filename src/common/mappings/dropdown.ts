// support/dropdown-mapping.ts
// mapping Fields => property names for dropdowns
export const dropdownFieldMap: Record<string, string> = {
    'Filter Attribute': 'filter_attribute_name',
    'Airport Station': 'query[airport_id]',
    'Damage Area': 'assessment[damage_area]',
    'Damage Issue': 'assessment[damage_issue]',
    'Confidence': 'assessment[confidence]',
    'Treatment': 'assessment[treatment]'
  };
  