import http from "../httpClient";
import { Leave } from "../../models/Leave";
import { CreateLeaveDTO } from "../../dtos/CreateLeaveDTO";

export class LeaveRepository {
    async getAll(): Promise<Leave[]> {
        const res = await http.get<Leave[]>("/leave");
        return res.data;
    }

    async create(data: CreateLeaveDTO): Promise<Leave> {
        const res = await http.post<Leave>("/leave", data);
        return res.data;
    }

    async approve(id: number): Promise<Leave> {
        const res = await http.patch<Leave>(`/leave/${id}/approve`, {});
        return res.data;
    }
}
