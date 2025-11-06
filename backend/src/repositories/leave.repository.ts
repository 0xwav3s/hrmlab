import { leaves } from '../data/store';
import { Leave } from '../models/leave.model';


export class LeaveRepository {
private nextId = 1;


findAll(): Leave[] { return leaves; }


findById(id: number): Leave | undefined { return leaves.find(l => l.id === id); }


create(l: Omit<Leave, 'id' | 'approved'>): Leave {
const entity = new Leave(this.nextId++, l.employeeId, l.startDate, l.endDate, l.reason, false);
leaves.push(entity);
return entity;
}
}