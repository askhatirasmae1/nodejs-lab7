import express from 'express';
import * as auteurController from '../../controllers/auteurController';
import { validateRequest } from '../../middlewares/validateRequest';
import {
  createAuteurSchema,
  updateAuteurSchema
} from '../../validations/auteurValidation';

const router = express.Router();

router
  .route('/')
  .get(auteurController.getAllAuteurs)
  .post(validateRequest(createAuteurSchema), auteurController.createAuteur);

router
  .route('/:id')
  .get(auteurController.getAuteurById)
  .put(validateRequest(updateAuteurSchema), auteurController.updateAuteur)
  .delete(auteurController.deleteAuteur);

export default router;