import type {
  CreateIncidentDTO,
  UpdateIncidentDTO,
  IIncident,
} from '../interfaces/incident.interface.js';
import { HttpError } from '../errors/http-error.js';
import { incidentRepository } from '../repositories/incidencia.repository.js';

export class IncidentService {
  getAll(): IIncident[] {
    return incidentRepository.findAll();
  }

  getById(id: number): IIncident {
    const incident = incidentRepository.findById(id);

    if (incident === null) {
      throw new HttpError(404, 'Incidencia no encontrada');
    }

    return incident;
  }

  create(data: CreateIncidentDTO): IIncident {
    const existingIncident = incidentRepository.findByTitle(data.title);

    if (existingIncident !== null) {
      throw new HttpError(409, 'Ya existe una incidencia con ese título');
    }

    return incidentRepository.create(data);
  }

  update(data: UpdateIncidentDTO): IIncident {
    const incident = incidentRepository.findById(data.id);

    if (incident === null) {
      throw new HttpError(404, 'Incidencia no encontrada');
    }

    return incidentRepository.update(data);
  }
}

export const incidentService = new IncidentService();
