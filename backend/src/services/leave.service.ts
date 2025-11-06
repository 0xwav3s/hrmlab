import { LeaveRepository } from '../repositories/leave.repository';
import { EmployeeService } from './employee.service';
import { CreateLeaveDTO } from '../dtos/leave.dto';
import { ApiError } from '../utils/apiError';


export class LeaveService {
    constructor(private repo = new LeaveRepository(), private employeeService = new EmployeeService()) { }


    getAll() { return this.repo.findAll(); }


    create(dto: CreateLeaveDTO) {
        if (!dto.employeeId || !dto.startDate || !dto.endDate || !dto.reason) throw new ApiError(400, 'Missing fields');


        // Validate dates: start <= end
        const s = new Date(dto.startDate);
        const e = new Date(dto.endDate);
        if (isNaN(s.getTime()) || isNaN(e.getTime())) throw new ApiError(400, 'Invalid dates');
        if (s > e) throw new ApiError(400, 'startDate must be <= endDate');


        const emp = this.employeeService.getById(dto.employeeId);
        if (emp.leaveBalance <= 0) throw new ApiError(400, 'Insufficient leave balance');


        emp.leaveBalance -= 1;


        return this.repo.create({ employeeId: dto.employeeId, startDate: dto.startDate, endDate: dto.endDate, reason: dto.reason } as any);
    }


    approve(id: number) {
        const leave = this.repo.findById(id);
        if (!leave) throw new ApiError(404, 'Leave not found');
        if (leave.approved) throw new ApiError(400, 'Leave already approved');
        leave.approved = true;
        return leave;
    }
}