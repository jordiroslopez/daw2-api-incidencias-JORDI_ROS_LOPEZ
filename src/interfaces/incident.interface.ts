export type Priority = 'low' | 'high';

export interface IIncident {
  id: number;
  title: string;
  priority: Priority;
  resolved: boolean;
}

export type CreateIncidentDTO = Pick<IIncident, 'title' | 'priority'>;
export type UpdateIncidentDTO = Pick<IIncident, 'id' | 'resolved'>;
