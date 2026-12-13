import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Monitor } from '../../models/Monitors';

import { MonitorService } from '../../services/monitor';
@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-formulario-monitor',
  styleUrl: './formulario-monitor.scss',
  templateUrl: './formulario-monitor.html',
})
export class FormularioMonitor {
  @Output() cerrarForm = new EventEmitter<void>();
  @Output() monitorCreado = new EventEmitter<Monitor>();


  formulario: FormGroup;
  monitores: Monitor[] = [];
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private monitorService: MonitorService,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.formulario = this.fb.group({
      nombre: [''],
      email: [''],
      telefono: ['']
    });
  }

  cerrar() {
    this.cerrarForm.emit();
  }


  guardarMonitor(): void {
    const valores = this.formulario.getRawValue();
    const nombre = String(valores['nombre'] ?? '').trim();
    const email = String(valores['email'] ?? '').trim();
    const telefono = String(valores['telefono'] ?? '').trim();

    if (!nombre) {
      this.mensajeError = 'El nombre del monitor es obligatorio.';
      return;
    }
    if (!email) {
      this.mensajeError = 'El email es obligatorio.';
      return;
    }
    if (!telefono) {
      this.mensajeError = 'El telefono es obligatorio.';
      return;
    }
    const monitor = new Monitor(
      0,
      nombre,
      email,
      telefono,
      '',
    );

    this.mensajeError = '';
    this.monitorService.create(monitor).subscribe({
      next: (monitorCreado) => {
        this.monitorCreado.emit(monitorCreado);
        this.formulario.reset();
        this.cerrar();
      },
      error: (error: unknown) => {
        this.mensajeError = 'No se pudo guardar el monitor. Inténtalo de nuevo.';
        console.error('No se pudo guardar el monitor.', error);
        this.changeDetector.markForCheck();
      },
    });
  }
}
