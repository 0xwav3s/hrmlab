import { useEffect, useState } from "react";
import { LeaveService } from "../services/LeaveService";
import { CreateLeaveDTO } from "../dtos/CreateLeaveDTO";

const service = new LeaveService();

export const useLeaves = () => {
    const [leaves, setLeaves] = useState<
        (CreateLeaveDTO & { id?: number; approved?: boolean })[]
    >([]);

    const refreshLeaves = async () => {
        const data = await service.getAll();
        setLeaves(data);
    };

    const addLeave = async () => {
        await refreshLeaves();
    };

    useEffect(() => {
        refreshLeaves();
    }, []);

    return { leaves, addLeave, refreshLeaves };
};
