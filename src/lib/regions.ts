/** Countries for the checkout form. `regions` fills the Province select; others get a free-text field. */
export const countries: { name: string; regions?: string[] }[] = [
  {
    name: 'Sri Lanka',
    regions: [
      'Western Province',
      'Central Province',
      'Southern Province',
      'Northern Province',
      'Eastern Province',
      'North Western Province',
      'North Central Province',
      'Uva Province',
      'Sabaragamuwa Province',
    ],
  },
  {
    name: 'Indonesia',
    regions: ['Bali', 'Banten', 'DKI Jakarta', 'East Java', 'Central Java', 'West Java', 'Yogyakarta', 'North Sumatra'],
  },
  { name: 'India', regions: ['Delhi', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Telangana', 'West Bengal'] },
  { name: 'United States', regions: ['California', 'Florida', 'Illinois', 'New York', 'Texas', 'Washington'] },
  { name: 'Australia', regions: ['New South Wales', 'Queensland', 'South Australia', 'Victoria', 'Western Australia'] },
  { name: 'Bangladesh' },
  { name: 'Canada' },
  { name: 'Germany' },
  { name: 'Malaysia' },
  { name: 'Singapore' },
  { name: 'United Kingdom' },
];
