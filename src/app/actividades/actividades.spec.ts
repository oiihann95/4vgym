import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actividad } from '../models/Actividad';
import { ActivityType } from '../models/ActivityType';
import { ActivityService } from '../services/activity';
import { Actividades } from './actividades';

describe('Actividades', () => {
  let component: Actividades;
  let fixture: ComponentFixture<Actividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actividades],
      providers: [{
        provide: ActivityService,
        useValue: { getAll: () => of([]), create: () => of(null), delete: () => of(void 0) },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(Actividades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add one day to the current date', () => {
    component.fecha = new Date(2026, 11, 31);

    component.sumarDia();

    expect(component.fecha).toEqual(new Date(2027, 0, 1));
  });

  it('adds a newly created activity to the selected day schedule', () => {
    component.fecha = new Date(2026, 11, 15);
    const actividad = new Actividad(
      3,
      new ActivityType(3, 'Yoga', 1),
      [1],
      '2026-12-15T10:30:00',
      '2026-12-15T13:30:00',
    );

    component.actividadCreada(actividad);

    expect(component.activities).toContain(actividad);
    expect(component.horarios[0].actividades).toContain(actividad);
  });

  it('deletes an activity and removes it from the selected day schedule', () => {
    component.fecha = new Date(2026, 11, 15);
    const actividad = new Actividad(
      3,
      new ActivityType(3, 'Yoga', 1),
      [1],
      '2026-12-15T10:30:00',
      '2026-12-15T13:30:00',
    );
    component.activities = [actividad];
    component.loadActivitiesByDate(component.fecha);

    component.eliminarActividad(actividad);

    expect(component.activities).toEqual([]);
    expect(component.activitiesDay).toEqual([]);
    expect(component.horarios[0].actividades).toEqual([]);
  });
});
