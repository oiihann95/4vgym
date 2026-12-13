
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-calendario',
  standalone: true,
  templateUrl: './calendario.html',
  styleUrl: './calendario.scss'
})
export class Calendario {

  @Output() fechaChange = new EventEmitter<Date>();

  fechaActual = new Date();

  fechaTemporal: Date | null = null;

  fechaAplicada: Date | null = null;

  meses = [
    'Enero', 'Febrero', 'Marzo', 'Abril',
    'Mayo', 'Junio', 'Julio', 'Agosto',
    'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  diasSemana = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  get mes(): number {
    return this.fechaActual.getMonth();
  }

  get anio(): number {
    return this.fechaActual.getFullYear();
  }


  obtenerSemanas(): (number | null)[][] {

    const primerDia = new Date(this.anio, this.mes, 1).getDay();
    const espacios = (primerDia + 6) % 7;

    const totalDias = new Date(this.anio, this.mes + 1, 0).getDate();

    const dias: (number | null)[] = [];

    for (let i = 0; i < espacios; i++) {
      dias.push(null);
    }

    for (let i = 1; i <= totalDias; i++) {
      dias.push(i);
    }

    const semanas: (number | null)[][] = [];

    for (let i = 0; i < dias.length; i += 7) {
      semanas.push(dias.slice(i, i + 7));
    }

    return semanas;
  }

  mesAnterior() {
    this.fechaActual = new Date(this.anio, this.mes - 1, 1);
  }

  mesSiguiente() {
    this.fechaActual = new Date(this.anio, this.mes + 1, 1);
  }

  seleccionarDia(dia: number | null) {

    if (dia === null) return;

    this.fechaTemporal = new Date(this.anio, this.mes, dia);
  }

  aplicar() {

    if (this.fechaTemporal) {
      this.fechaAplicada = new Date(this.fechaTemporal);
      this.fechaChange.emit(this.fechaAplicada);
    }

  }

  cancelar() {

    this.fechaTemporal = this.fechaAplicada
      ? new Date(this.fechaAplicada)
      : null;

  }

}
