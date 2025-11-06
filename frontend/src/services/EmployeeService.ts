import { EmployeeRepository } from "../api/repositories/employeeRepository";
import { CreateEmployeeDTO } from "../dtos/CreateEmployeeDTO";

export class EmployeeService {
    private repo = new EmployeeRepository();

    getAll = () => this.repo.getAll();
    create = (dto: CreateEmployeeDTO) => this.repo.create(dto);
    delete = (id: number) => this.repo.delete(id);
}
