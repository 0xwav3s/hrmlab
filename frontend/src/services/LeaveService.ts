import { LeaveRepository } from "../api/repositories/leaveRepository";
import { CreateLeaveDTO } from "../dtos/CreateLeaveDTO";

export class LeaveService {
  private repo = new LeaveRepository();

  getAll = () => this.repo.getAll();
  create = (dto: CreateLeaveDTO) => this.repo.create(dto);
  approve = (id: number) => this.repo.approve(id);
}