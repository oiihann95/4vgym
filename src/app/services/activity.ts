import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Actividad, NuevaActividad } from '../models/Actividad';

@Injectable({
    providedIn: 'root'
})
export class ActivityService {

    private apiUrl =
        'http://localhost:3000/activities';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Actividad[]> {
        return this.http.get<Actividad[]>(
            this.apiUrl
        );
    }

    create(activity: NuevaActividad): Observable<Actividad> {
        return this.http.post<Actividad>(
            this.apiUrl,
            activity
        );
    }

    update(
        id: number,
        activity: Actividad
    ): Observable<Actividad> {

        return this.http.put<Actividad>(
            `${this.apiUrl}/${id}`,
            activity
        );
    }

    delete(id: number) {
        return this.http.delete(
            `${this.apiUrl}/${id}`
        );
    }


}