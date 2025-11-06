import express from 'express';
import cors from 'cors';
import employeeRoutes from './routes/employee.routes';
import leaveRoutes from './routes/leave.routes';
import { errorHandler } from './middlewares/errorHandler';


const app = express();
app.use(cors());
app.use(express.json());


app.use('/employees', employeeRoutes);
app.use('/leave', leaveRoutes);


app.use(errorHandler);


export default app;