export const C = {
  green: '#55B04A', greenDark: '#347D2D', navy: '#1C2833',
  sky: '#8DD3FF', skyPale: '#E6F7FF', bg: '#F5F8F5',
  card: '#FFFFFF', text: '#1C2833', muted: '#7D7D7D',
  line: '#E5EAE5', danger: '#C94C4C', amber: '#D99A2B'
};
export const pillars = [
  'Spiritual','Mental','Emotional','Physical','Financial','Relational','Purpose & Productivity'
] as const;
export type Pillar = typeof pillars[number];
