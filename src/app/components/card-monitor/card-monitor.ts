import { Component, Input } from '@angular/core';
import { Monitor } from '../../models/Monitors';

@Component({
  imports: [],
  selector: 'app-card-monitor',
  styleUrl: './card-monitor.scss',
  templateUrl: './card-monitor.html',
})
export class CardMonitor {
  @Input({ required: true }) monitor!: Monitor;
}
