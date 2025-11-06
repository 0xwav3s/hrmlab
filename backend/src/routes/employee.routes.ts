import { Router } from 'express';
import * as ctrl from '../controllers/employee.controller';


const router = Router();
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);
router.get('/:id', ctrl.getById);
router.delete('/:id', ctrl.remove);


export default router;