import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller.js';
const incidentController = new IncidentController();

const incidentRouter = Router();

// PETICION LISTA DE INCIDENCIAS
incidentRouter.get('/', (req, res, next) => {
  incidentController.getAll(req, res, next);
});

// PETICION INCIDENCIA POR ID
incidentRouter.get('/:id', (req, res, next) => {
  incidentController.getById(req, res, next);
});

// PETICION GENERAR INCIDENCIA
incidentRouter.post('/', (req, res, next) => {
  incidentController.create(req, res, next);
});

// PETICION ACCTUALIZAR INCIDENCIA
incidentRouter.patch('/:id', (req, res, next) => {
  incidentController.update(req, res, next);
});

// PETICION ELIMINAR INCIDENCIA
incidentRouter.delete('/:id', (req, res, next) => {
  incidentController.delete(req, res, next);
});

export default incidentRouter;
