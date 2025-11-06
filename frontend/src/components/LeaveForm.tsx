import React, { useState } from "react";
import { LeaveService } from "../services/LeaveService";
import { CreateLeaveDTO } from "../dtos/CreateLeaveDTO";

const service = new LeaveService();

export const LeaveForm: React.FC<{ onAdd: () => void }> = ({ onAdd }) => {
  const [form, setForm] = useState<CreateLeaveDTO>({
    employeeId: 0,
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await service.create(form);
      alert("Leave request created successfully!");
      onAdd();
      setForm({ employeeId: 0, startDate: "", endDate: "", reason: "" });
    } catch (err) {
      alert("Error creating leave request");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-2">
      <h3>Create Leave Request</h3>
      <input
        type="number"
        placeholder="Employee ID"
        value={form.employeeId || ""}
        onChange={(e) => setForm({ ...form, employeeId: Number(e.target.value) })}
      />
      <input
        type="date"
        value={form.startDate}
        onChange={(e) => setForm({ ...form, startDate: e.target.value })}
      />
      <input
        type="date"
        value={form.endDate}
        onChange={(e) => setForm({ ...form, endDate: e.target.value })}
      />
      <input
        placeholder="Reason"
        value={form.reason}
        onChange={(e) => setForm({ ...form, reason: e.target.value })}
      />
      <button type="submit">Request Leave</button>
    </form>
  );
};
