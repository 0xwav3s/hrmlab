import { Employee } from "../models/Employee";

interface Props {
    employees: Employee[];
    onDelete: (id: number) => void;
}

export default function EmployeeTable({ employees, onDelete }: Props) {
    return (
        <table>
            <thead>
                <tr><th>ID</th><th>Name</th><th>Department</th><th>Balance</th><th>Action</th></tr>
            </thead>
            <tbody>
                {employees.map(e => (
                    <tr key={e.id}>
                        <td>{e.id}</td>
                        <td>{e.name}</td>
                        <td>{e.department}</td>
                        <td>{e.leaveBalance}</td>
                        <td><button onClick={() => onDelete(e.id)}>❌</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
