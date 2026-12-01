import type { NextFunction, Request, Response } from 'express';
import type {
  CreateIncidentDTO,
  UpdateIncidentDTO,
  Priority,
} from '../interfaces/incident.interface.js';
import { HttpError } from '../errors/http-error.js';
import { incidentService } from '../services/incident.service.js';
import { isBooleanObject } from 'util/types';
import { bool, boolean, string } from 'joi';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPriority(value: unknown): value is Priority {
  return value === 'low' || value === 'high';
}

export class IncidentController {
  getAll(_req: Request, res: Response, next: NextFunction): void {
    try {
      const incidents = incidentService.getAll();
      res.status(200).json({ data: incidents });
    } catch (error: unknown) {
      next(error);
    }
  }

  getById(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, 'El ID debe ser un entero positivo');
      }

      const incident = incidentService.getById(id);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  create(req: Request, res: Response, next: NextFunction): void {
    try {
      const body: unknown = req.body;

      if (!isRecord(body)) {
        throw new HttpError(400, 'El body debe ser un objeto JSON');
      }

      const title = body.title;
      const priority = body.priority;

      if (typeof title !== 'string') {
        throw new HttpError(400, 'El campo title debe ser un texto');
      }

      const normalizedTitle = title.trim();

      if (normalizedTitle.length === 0) {
        throw new HttpError(400, 'El título no puede estar vacío');
      }

      if (!isPriority(priority)) {
        throw new HttpError(400, 'La prioridad debe ser low o high');
      }

      const input: CreateIncidentDTO = {
        title: normalizedTitle,
        priority,
      };

      const incident = incidentService.create(input);
      res.status(201).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  update(req: Request, res: Response, next: NextFunction): void {
    try {
      const body: unknown = req.body;
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, 'El ID debe ser un entero positivo');
      }

      if (!isRecord(body)) {
        throw new HttpError(400, 'El body debe ser un objeto JSON');
      }

      const resolved = body.resolved;

      if (typeof resolved !== 'boolean') {
        throw new HttpError(
          400,
          'El campo resolved debe ser un booleano (true o false)'
        );
      }

      const boolResolved = resolved.valueOf();

      const input: UpdateIncidentDTO = {
        id,
        resolved: boolResolved,
      };

      const incident = incidentService.update(input);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }

  delete(req: Request, res: Response, next: NextFunction): void {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        throw new HttpError(400, 'El ID debe ser un entero positivo');
      }

      const incident = incidentService.delete(id);
      res.status(200).json({ data: incident });
    } catch (error: unknown) {
      next(error);
    }
  }
}

export const incidentController = new IncidentController();
