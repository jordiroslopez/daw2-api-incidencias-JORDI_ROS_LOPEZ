import type {
  CreateIncidentDTO,
  IIncident,
} from '../interfaces/incident.interface.js';
import incidents from '../incidentes.js';

let nextId = 3;

export class IncidentRepository {
  findAll(): IIncident[] {
    return [...incidents];
  }

  findById(id: number): IIncident | null {
    return incidents.find((incident) => incident.id === id) ?? null;
  }

  findByTitle(title: string): IIncident | null {
    const normalizedTitle = title.trim().toLocaleLowerCase();
    return (
      incidents.find(
        (incident) =>
          incident.title.trim().toLocaleLowerCase() === normalizedTitle
      ) ?? null
    );
  }

  create(data: CreateIncidentDTO): IIncident {
    const incident: IIncident = {
      id: nextId,
      title: data.title,
      priority: data.priority,
      resolved: false,
    };

    nextId += 1;
    incidents.push(incident);

    return incident;
  }
}

export const incidentRepository = new IncidentRepository();
