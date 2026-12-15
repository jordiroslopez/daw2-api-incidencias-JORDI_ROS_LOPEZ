import type {
  CreateIncidentDTO,
  UpdateIncidentDTO,
  IIncident,
} from '../interfaces/incident.interface.js';
import { HttpError } from '../errors/http-error.js';
import { incidentRepository } from '../repositories/incidencia.repository.js';

export class IncidentService {
  // OBTENER LISTA DE INCIDENCIAS
  getAll(): IIncident[] {
    return incidentRepository.findAll();
  }

  // OBTENER INCIDENCIA POR ID
  getById(id: number): IIncident {
    const incident = incidentRepository.findById(id);

    if (incident === null) {
      throw new HttpError(404, 'Incidencia no encontrada');
    }

    return incident;
  }

  // OBTENER INCIDENCIA CREATE
  create(data: CreateIncidentDTO): IIncident {
    const existingIncident = incidentRepository.findByTitle(data.title);

    if (existingIncident !== null) {
      throw new HttpError(409, 'Ya existe una incidencia con ese título');
    }

    return incidentRepository.create(data);
  }

  // OBTENER INCIDENCIA ACTUALIZADA
  update(data: UpdateIncidentDTO): IIncident {
    const incident = incidentRepository.findById(data.id);

    if (incident === null) {
      throw new HttpError(404, 'Incidencia no encontrada');
    }

    return incidentRepository.update(data);
  }

  // OBTENER MENSAJE INCIDENCIA ELIMINADA
  delete(id: number): null {
    const incident = incidentRepository.findById(id);

    if (incident === null) {
      throw new HttpError(404, 'Incidencia no encontrada');
    }

    if (incident.resolved === false) {
      throw new HttpError(409, 'Esta incidencia no esta resuelta aún.');
    }

    return incidentRepository.delete(id);
  }
}

export const incidentService = new IncidentService();
