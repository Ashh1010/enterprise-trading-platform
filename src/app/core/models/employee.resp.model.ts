import { Employee_Req } from "./employee-req.model";

export interface Employee_Resp {
    users: Employee_Req[];
    total: number;
    skip: number;
    limit: number;
}