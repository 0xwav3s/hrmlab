import { useEffect, useState } from "react";
import { Employee } from "../models/Employee";
import { EmployeeService } from "../services/EmployeeService";

export function useEmployees() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(false);
    const service = new EmployeeService();

    useEffect(() => { fetchEmployees(); }, []);

    const fetchEmployees = async () => {
        setLoading(true);
        const data = await service.getAll();
        setEmployees(data);
        setLoading(false);
    };

    const addEmployee = async (name: string, department: string, balance: number) => {
        await service.create({ name, department, leaveBalance: balance });
        fetchEmployees();
    };

    const removeEmployee = async (id: number) => {
        await service.delete(id);
        fetchEmployees();
    };

    return { employees, loading, addEmployee, removeEmployee };
}
