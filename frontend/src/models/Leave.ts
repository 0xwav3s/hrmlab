export interface Leave {
    id: number;
    employeeId: number;
    startDate: string;
    endDate: string;
    reason: string;
    approved: boolean;
}
