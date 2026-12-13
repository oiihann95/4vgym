import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { Actividad } from '../../models/Actividad';
import { ActivityType } from '../../models/ActivityType';
import { Monitor } from '../../models/Monitors';
import { ActivityTypeService } from '../../services/activity-type';
import { MonitorService } from '../../services/monitor';
import { FormularioActividad } from '../formulario-actividad/formulario-actividad';

@Component({
  imports: [FormularioActividad],
  selector: 'app-card-actividad',
  styleUrl: './card-actividad.scss',
  templateUrl: './card-actividad.html',
})
export class CardActividad {

  constructor(
    private monitorService: MonitorService,
    private activityTypeService: ActivityTypeService,
    private changeDetector: ChangeDetectorRef,
  ) { }

  monitores: Monitor[] = [];
  tipoActividad: ActivityType | null = null;
  @Input() fechaInicio = '';
  @Input() fechaFin = '';
  @Output() actividadCreada = new EventEmitter<Actividad>();
  @Output() actividadEliminada = new EventEmitter<Actividad>();

  private _actividad: Actividad | null = null;

  @Input()
  set actividad(value: Actividad | null) {
    this._actividad = value;
    this.monitores = [];
    this.tipoActividad = null;

    if (!value) {
      return;
    }

    const idsMonitores = value.monitors_id ?? value.monitorsId ?? [];

    this.monitorService.getAll().subscribe({
      next: (monitores) => {
        for (const id of idsMonitores) {
          for (const monitor of monitores) {
            if (Number(monitor.id) === Number(id)) {
              this.monitores.push(monitor);
              break;
            }
          }
        }

        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        console.error('No se pudieron cargar los monitores.', error);
      },
    });


    if (value.activity_type) {
      this.tipoActividad = value.activity_type;
    } else if (value.activity_type_id !== undefined) {
      const idActividad = value.activity_type_id;

      this.activityTypeService.getAll().subscribe({
        next: (tiposActividad) => {
          for (const tipo of tiposActividad) {
            if (Number(tipo.id) === Number(idActividad)) {
              this.tipoActividad = tipo;
              break;
            }
          }

          this.changeDetector.markForCheck();
        },
        error: (error: unknown) => {
          console.error('No se pudieron cargar los tipos de actividad.', error);
        }
      });
    }
  }

  get actividad(): Actividad | null {
    return this._actividad;
  }


  mostrarModal = false;

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}