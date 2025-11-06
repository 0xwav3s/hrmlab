import { useState } from "react";

interface Props {
  onAdd: (name: string, dept: string, balance: number) => Promise<void> | void;
}

export default function EmployeeForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [dept, setDept] = useState("");
  const [balance, setBalance] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await onAdd(name, dept, balance);
      setName("");
      setDept("");
      setBalance(0);
    } catch (err: any) {
      // Nếu onAdd throw error từ fetch, lấy message
      console.log(err);
      if (err.message) setError(err.message);
      else setError("Something went wrong while adding employee.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 space-y-2">
      <h3>Add Employee</h3>

      {error && <p className="error-message">{error}</p>}

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={dept}
        onChange={(e) => setDept(e.target.value)}
        placeholder="Department"
      />
      <input
        type="number"
        value={balance}
        onChange={(e) => setBalance(+e.target.value)}
        placeholder="Leave Balance"
      />
      <button type="submit">Add Employee</button>
    </form>
  );
}
