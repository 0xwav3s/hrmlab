import http from "../httpClient";
import { Employee } from "../../models/Employee";
import { CreateEmployeeDTO } from "../../dtos/CreateEmployeeDTO";

export class EmployeeRepository {
    async getAll(): Promise<Employee[]> {
        const res = await http.get<Employee[]>("/employees");
        return res.data;
    }

    async create(data: CreateEmployeeDTO): Promise<Employee> {
        const res = await http.post<Employee>("/employees", data);
        return res.data;
    }

    async delete(id: number): Promise<void> {
        await http.delete(`/employees/${id}`);
    }
}
