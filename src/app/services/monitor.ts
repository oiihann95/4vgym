import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Monitor } from '../models/Monitors';

@Injectable({
    providedIn: 'root'
})
export class MonitorService {

    private apiUrl = 'http://localhost:3000/monitors';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Monitor[]> {
        return this.http.get<Monitor[]>(this.apiUrl);
    }

    getById(id: number): Observable<Monitor> {
        return this.http.get<Monitor>(`${this.apiUrl}/${id}`);
    }

    create(monitor: Monitor): Observable<Monitor> {
        return this.http.post<Monitor>(
            this.apiUrl,
            monitor
        );
    }

    update(id: number, monitor: Monitor): Observable<Monitor> {
        return this.http.put<Monitor>(
            `${this.apiUrl}/${id}`,
            monitor
        );
    }

    delete(id: number) {
        return this.http.delete(
            `${this.apiUrl}/${id}`
        );
    }
}