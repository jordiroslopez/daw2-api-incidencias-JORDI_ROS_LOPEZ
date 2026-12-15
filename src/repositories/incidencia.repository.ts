import type {
  CreateIncidentDTO,
  UpdateIncidentDTO,
  IIncident,
} from '../interfaces/incident.interface.js';
import incidents from '../incidentes.js';
import logger from '../config/logger.js';

let nextId = 3;

export class IncidentRepository {
  // ENCONTRAR TODAS LAS INCIDENCIAS
  findAll(): IIncident[] {
    logger.debug(
      {
        incidents: incidents,
      },
      'Repository: Get incidents'
    );

    return [...incidents];
  }

  // ENCONTRAR INCIDENCIA POR ID
  findById(id: number): IIncident | null {
    const incident = incidents.find((incident) => incident.id === id) ?? null;

    logger.debug(
      {
        incident: incident,
      },
      'Repository: Get incident'
    );

    return incident;
  }

  // ENCONTRAR INCIDENCIA POR TITULO
  findByTitle(title: string): IIncident | null {
    const normalizedTitle = title.trim().toLocaleLowerCase();
    return (
      incidents.find(
        (incident) =>
          incident.title.trim().toLocaleLowerCase() === normalizedTitle
      ) ?? null
    );
  }

  // CREAR INCIDENCIA
  create(data: CreateIncidentDTO): IIncident {
    const incident: IIncident = {
      id: nextId,
      title: data.title,
      priority: data.priority,
      resolved: false,
    };

    nextId += 1;
    incidents.push(incident);

    logger.debug(
      {
        incident: incident,
      },
      'Repository: Incident created'
    );

    return incident;
  }

  // ACTUALIZAR INCIDENCIA
  update(data: UpdateIncidentDTO): IIncident {
    const index = incidents.findIndex((inci) => inci.id === data.id);
    const incident = incidents[index];

    if (incident.resolved !== undefined) {
      incident.resolved = data.resolved;
    }

    logger.debug(
      {
        incident: incidents[index],
      },
      'Repository: Incident updated'
    );

    return incidents[index];
  }

  // ELIMINAR INCIDENCIA
  delete(id: number): null {
    const index = incidents.findIndex((inci) => inci.id === id);

    incidents.splice(index, 1);

    logger.debug(
      {
        incident: null,
      },
      'Repository: Incident deleted'
    );

    return null;
  }
}

export const incidentRepository = new IncidentRepository();
