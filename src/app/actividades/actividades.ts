import { DatePipe, registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { Component } from '@angular/core';
import { Calendario } from '../components/calendario/calendario';
import { CardActividad } from '../components/card-actividad/card-actividad';
import { Actividad } from '../models/Actividad';
import { ActivityService } from '../services/activity';
registerLocaleData(localeEs);

type Horario = {
  inicio: string;
  fin: string;
  actividades: Actividad[];
};

@Component({
  imports: [DatePipe, Calendario, CardActividad],
  selector: 'app-actividades',
  styleUrl: './actividades.scss',
  templateUrl: './actividades.html',
})
export class Actividades {

  constructor(private activityService: ActivityService) { }

  fecha = new Date();
  activities: Actividad[] = [];
  activitiesDay: Actividad[] = [];

  horarios: Horario[] = [
    { inicio: '10:30', fin: '13:30', actividades: [] },
    { inicio: '13:30', fin: '17:30', actividades: [] },
    { inicio: '17:30', fin: '19:00', actividades: [] }
  ];

  ngOnInit(): void {

    this.activityService.getAll()
      .subscribe(data => {

        this.activities = data;

        this.loadActivitiesByDate(this.fecha);

      });

  }
  loadActivitiesByDate(selectedDate: Date): void {

    this.activitiesDay = this.activities.filter(activity => (
      new Date(activity.date_start).getFullYear() === selectedDate.getFullYear() &&
      new Date(activity.date_start).getMonth() === selectedDate.getMonth() &&
      new Date(activity.date_start).getDate() === selectedDate.getDate()
    ));

    const nuevosHorarios = [];

    for (const horario of this.horarios) {

      const inicioHorario = this.horaEnFecha(selectedDate, horario.inicio);
      const finHorario = this.horaEnFecha(selectedDate, horario.fin);

      const actividades = [];

      for (const activity of this.activitiesDay) {

        const inicioActividad = new Date(activity.date_start);
        const finActividad = new Date(activity.date_end);

        if (inicioActividad < finHorario && finActividad > inicioHorario) {
          actividades.push(activity);
        }
      }

      nuevosHorarios.push({
        ...horario,
        actividades: actividades
      });
    }

    this.horarios = nuevosHorarios;

  }

  private horaEnFecha(fecha: Date, hora: string): Date {
    const [horas, minutos] = hora.split(':').map(Number);
    const resultado = new Date(fecha);
    resultado.setHours(horas, minutos, 0, 0);
    return resultado;
  }

  sumarDia(): void {
    const siguienteFecha = new Date(this.fecha);
    siguienteFecha.setDate(siguienteFecha.getDate() + 1);
    this.fecha = siguienteFecha;
    this.loadActivitiesByDate(this.fecha);
  }

  restarDia(): void {
    const siguienteFecha = new Date(this.fecha);
    siguienteFecha.setDate(siguienteFecha.getDate() - 1);
    this.fecha = siguienteFecha;
    this.loadActivitiesByDate(this.fecha);

  }

  recibirFecha(fecha: Date) {
    this.fecha = fecha;
    this.loadActivitiesByDate(this.fecha);
  }


  
}
