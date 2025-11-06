import { Router } from 'express';
import * as ctrl from '../controllers/leave.controller';


const router = Router();
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);
router.patch('/:id/approve', ctrl.approve);


export default router;