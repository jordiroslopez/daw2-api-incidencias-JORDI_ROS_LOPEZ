export interface IIncident {
  id: number;
  title: string;
  priority: 'low' | 'high';
  resolved: boolean;
}
