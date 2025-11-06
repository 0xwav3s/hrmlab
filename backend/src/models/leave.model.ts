export class Leave {
    constructor(
        public id: number,
        public employeeId: number,
        public startDate: string,
        public endDate: string,
        public reason: string,
        public approved = false
    ) { }
}