import React from "react";
import { CreateLeaveDTO } from "../dtos/CreateLeaveDTO";
import { LeaveService } from "../services/LeaveService";

interface LeaveTableProps {
  leaves: (CreateLeaveDTO & { id?: number; approved?: boolean })[];
  onRefresh: () => void;
}

export const LeaveTable: React.FC<LeaveTableProps> = ({ leaves, onRefresh }) => {
  const service = new LeaveService();

  const handleApprove = async (id: number | undefined) => {
    if (!id) return alert("Invalid leave ID");
    try {
      await service.approve(id);
      alert("Leave approved successfully!");
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Failed to approve leave request.");
    }
  };

  return (
    <div className="card p-4 space-y-2">
      <h3>All Leave Requests</h3>
      {leaves.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <table className="leave-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee ID</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.id ?? "-"}</td>
                <td>{leave.employeeId}</td>
                <td>{leave.startDate}</td>
                <td>{leave.endDate}</td>
                <td>{leave.reason}</td>
                <td>
                  {leave.approved ? (
                    <span className="status-approved">✅ Approved</span>
                  ) : (
                    <span className="status-pending">⏳ Pending</span>
                  )}
                </td>
                <td>
                  {!leave.approved && leave.id && (
                    <button
                      className="approve-btn"
                      onClick={() => handleApprove(leave.id)}
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
