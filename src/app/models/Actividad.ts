import { ActivityType } from "./ActivityType";

export interface NuevaActividad {
    activity_type_id: number;
    monitors_id: number[];
    date_start: string;
    date_end: string;
}

export class Actividad {
    id!: number;
    activity_type?: ActivityType;
    activity_type_id?: number;
    monitors_id?: (number | string)[];
    monitorsId?: (number | string)[];

    date_start!: string;
    date_end!: string;

    constructor(id: number, activity_type: ActivityType, monitors: (number | string)[], date_start: string, date_end: string) {
        this.id = id;
        this.activity_type = activity_type;
        this.monitors_id = monitors;
        this.date_start = date_start;
        this.date_end = date_end;
    }
}