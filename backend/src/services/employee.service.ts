import { EmployeeRepository } from '../repositories/employee.repository';
import { CreateEmployeeDTO } from '../dtos/employee.dto';
import { ApiError } from '../utils/apiError';


export class EmployeeService {
    constructor(private repo = new EmployeeRepository()) { }


    getAll() { return this.repo.findAll(); }


    getById(id: number) {
        const e = this.repo.findById(id);
        if (!e) throw new ApiError(404, 'Employee not found');
        return e;
    }


    create(dto: CreateEmployeeDTO) {
        if (!dto.name || !dto.department || dto.leaveBalance == null) throw new ApiError(400, 'Missing fields');
        if (dto.leaveBalance < 0) throw new ApiError(400, 'leaveBalance must be >= 0');
        return this.repo.create({ name: dto.name, department: dto.department, leaveBalance: dto.leaveBalance } as any);
    }


    delete(id: number) {
        const ok = this.repo.delete(id);
        if (!ok) throw new ApiError(404, 'Employee not found');
    }
}