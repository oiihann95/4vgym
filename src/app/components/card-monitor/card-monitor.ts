import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Monitor } from '../../models/Monitors';

@Component({
  imports: [],
  selector: 'app-card-monitor',
  styleUrl: './card-monitor.scss',
  templateUrl: './card-monitor.html',
})
export class CardMonitor {
  @Input({ required: true }) monitor!: Monitor;
  @Output() eliminarMonitor = new EventEmitter<number>();

  solicitarEliminar(): void {
    this.eliminarMonitor.emit(this.monitor.id);
  }

  
}
