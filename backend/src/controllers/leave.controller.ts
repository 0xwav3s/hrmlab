import { Request, Response, NextFunction } from 'express';
import { LeaveService } from '../services/leave.service';


const service = new LeaveService();


export const getAll = (req: Request, res: Response, next: NextFunction) => {
    try { res.json(service.getAll()); } catch (err) { next(err); }
};


export const create = (req: Request, res: Response, next: NextFunction) => {
    try { const leave = service.create(req.body); res.status(201).json(leave); } catch (err) { next(err); }
};


export const approve = (req: Request, res: Response, next: NextFunction) => {
    try { const leave = service.approve(Number(req.params.id)); res.json(leave); } catch (err) { next(err); }
};