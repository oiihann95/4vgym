import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ActivityType } from '../models/ActivityType';

@Injectable({
    providedIn: 'root'
})
export class ActivityTypeService {

    private apiUrl =
        'http://localhost:3000/activity-types';

    constructor(private http: HttpClient) { }

    getAll(): Observable<ActivityType[]> {
        return this.http.get<ActivityType[]>(
            this.apiUrl
        );
    }
}