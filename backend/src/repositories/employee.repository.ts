import { employees } from '../data/store';
import { Employee } from '../models/employee.model';


export class EmployeeRepository {
    private nextId = 1;


    findAll(): Employee[] { return employees; }


    findById(id: number): Employee | undefined { return employees.find(e => e.id === id); }


    create(emp: Omit<Employee, 'id'>): Employee {
        const entity = new Employee(this.nextId++, emp.name, emp.department, emp.leaveBalance);
        employees.push(entity);
        return entity;
    }


    delete(id: number): boolean {
        const idx = employees.findIndex(e => e.id === id);
        if (idx === -1) return false;
        employees.splice(idx, 1);
        return true;
    }
}