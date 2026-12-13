import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Actividad } from '../models/Actividad';
import { Monitor } from '../models/Monitors';
import { MonitorService } from '../services/monitor';

@Component({
  imports: [],
  selector: 'app-card-actividad',
  styleUrl: './card-actividad.scss',
  templateUrl: './card-actividad.html',
})
export class CardActividad implements OnChanges {
  @Input() actividad: Actividad | null = null;
  monitores: Monitor[] = [];

  constructor(private monitorService: MonitorService) { }

  ngOnChanges(_changes: SimpleChanges): void {
    const activityMonitorIds = [
      ...(this.actividad?.monitors_id ?? []),
      ...(this.actividad?.monitorsId ?? []),
    ];
    const monitorIds = new Set(activityMonitorIds.map(Number));
    if (monitorIds.size === 0) {
      this.monitores = [];
      return;
    }

    this.monitorService.getAll().subscribe(monitores => {
      this.monitores = monitores.filter(monitor => monitorIds.has(Number(monitor.id)));
    });
  }
}
