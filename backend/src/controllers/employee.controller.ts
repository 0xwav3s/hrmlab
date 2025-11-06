import { Request, Response, NextFunction } from 'express';
import { EmployeeService } from '../services/employee.service';


const service = new EmployeeService();


export const getAll = (req: Request, res: Response, next: NextFunction) => {
    try { res.json(service.getAll()); } catch (err) { next(err); }
};


export const getById = (req: Request, res: Response, next: NextFunction) => {
    try { res.json(service.getById(Number(req.params.id))); } catch (err) { next(err); }
};


export const create = (req: Request, res: Response, next: NextFunction) => {
    try { const emp = service.create(req.body); res.status(201).json(emp); } catch (err) { next(err); }
};


export const remove = (req: Request, res: Response, next: NextFunction) => {
    try { service.delete(Number(req.params.id)); res.json({ message: 'Deleted' }); } catch (err) { next(err); }
};