export class ActivityType {
    id!: number;
    name!: string;
    numberMonitors!: number;

    constructor(id: number, name: string, numberMonitors: number) {
        this.id = id;
        this.name = name;
        this.numberMonitors = numberMonitors;
    }

}