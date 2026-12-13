import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Actividad, NuevaActividad } from '../../models/Actividad';
import { ActivityType } from '../../models/ActivityType';
import { Monitor } from '../../models/Monitors';
import { ActivityService } from '../../services/activity';
import { ActivityTypeService } from '../../services/activity-type';
import { MonitorService } from '../../services/monitor';
@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-formulario-actividad',
  styleUrl: './formulario-actividad.scss',
  templateUrl: './formulario-actividad.html',
})

export class FormularioActividad {
  @Output() cerrarForm = new EventEmitter<void>();
  @Output() actividadCreada = new EventEmitter<Actividad>();
  @Input({ required: true }) fechaInicio = '';
  @Input({ required: true }) fechaFin = '';

  formulario: FormGroup;
  tiposActividad: ActivityType[] = [];
  monitores: Monitor[] = [];
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private activityService: ActivityService,
    private activityTypeService: ActivityTypeService,
    private monitorService: MonitorService,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.formulario = this.fb.group({
      tipoActividad: [''],
      monitor1: [''],
      monitorN: ['']
    });
  }

  ngOnInit(): void {
    this.monitorService.getAll().subscribe({
      next: (monitores) => {
        this.monitores = monitores;
        this.changeDetector.markForCheck();
      },
    });

    this.activityTypeService.getAll().subscribe({
      next: (activityType) => {
        this.tiposActividad = activityType;
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        console.error('No se pudieron cargar los tipos de actividad.', error);
      },
    });
  }

  cerrar() {
    this.cerrarForm.emit();
  }

  get necesitaDosMonitores(): boolean {
    const tipoId = Number(this.formulario.controls['tipoActividad'].value);
    return this.tiposActividad.find((tipo) => tipo.id === tipoId)?.numberMonitors === 2;
  }

  guardar(): void {
    const valores = this.formulario.getRawValue();
    const tipoId = Number(valores['tipoActividad']);
    const tipo = this.tiposActividad.find((actividad) => actividad.id === tipoId);

    if (!tipo) {
      this.mensajeError = 'Selecciona un tipo de actividad.';
      return;
    }

    const valoresMonitores = tipo.numberMonitors === 2
      ? [valores['monitor1'], valores['monitorN']]
      : [valores['monitor1']];
    const monitorIds = valoresMonitores
      .filter((id) => id !== '' && id !== null && id !== undefined)
      .map(Number);

    if (monitorIds.length !== tipo.numberMonitors) {
      this.mensajeError = `Selecciona ${tipo.numberMonitors} monitor(es).`;
      return;
    }

    if (new Set(monitorIds).size !== monitorIds.length) {
      this.mensajeError = 'Selecciona monitores diferentes.';
      return;
    }

    if (!this.fechaInicio || !this.fechaFin || new Date(this.fechaFin) <= new Date(this.fechaInicio)) {
      this.mensajeError = 'La fecha o el horario de la actividad no son válidos.';
      return;
    }

    this.mensajeError = '';
    const nuevaActividad: NuevaActividad = {
      activity_type_id: tipoId,
      monitors_id: monitorIds,
      date_start: this.fechaInicio,
      date_end: this.fechaFin,
    };

    this.activityService.create(nuevaActividad).subscribe({
      next: (actividad) => {
        this.actividadCreada.emit(actividad);
        this.cerrar();
      },
      error: (error: unknown) => {
        this.mensajeError = 'No se pudo guardar la actividad. Inténtalo de nuevo.';
        console.error('No se pudo guardar la actividad.', error);
        this.changeDetector.markForCheck();
      },
    });
  }
}
