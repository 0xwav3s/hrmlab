import React from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";
import { useEmployees } from "../hooks/useEmployees";

import { LeaveForm } from "../components/LeaveForm";
import { LeaveTable } from "../components/LeaveTable";
import { useLeaves } from "../hooks/useLeaves";

export default function EmployeesPage() {
    // Nhân viên
    const { employees, addEmployee, removeEmployee } = useEmployees();

    // Nghỉ phép
    const { leaves, addLeave, refreshLeaves } = useLeaves();

    return (
        <div className="container space-y-8">
            {/* ================== Employees ================== */}
            <section>
                <h2>👥 Employees</h2>
                <EmployeeForm onAdd={addEmployee} />
                <EmployeeTable employees={employees} onDelete={removeEmployee} />
            </section>

            {/* ================== Leave Requests ================== */}
            <section>
                <h2>🏖️ Leave Requests</h2>
                <LeaveForm onAdd={addLeave} />
                <LeaveTable leaves={leaves} onRefresh={refreshLeaves} />
            </section>
        </div>
    );
}
