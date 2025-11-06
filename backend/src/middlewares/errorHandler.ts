import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/apiError';


export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    console.error(err);
    if (err instanceof ApiError) {
        res.status(err.statusCode).json({ error: err.message });
    } else {
        res.status(500).json({ error: 'Internal server error' });
    }
}