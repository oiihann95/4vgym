import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-formulario-actividad',
  styleUrl: './formulario-actividad.scss',
  templateUrl: './formulario-actividad.html',
})

export class FormularioActividad {
  @Output() cerrarForm = new EventEmitter<void>();

  formulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      tipoActividad: [''],
      monitor1: [''],
      monitorN: ['']
    });
  }

  cerrar() {
    this.cerrarForm.emit();
  }

  guardar() {
    console.log(this.formulario.value);
    this.cerrar();
  }
}
