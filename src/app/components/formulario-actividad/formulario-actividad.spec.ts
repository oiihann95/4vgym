import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Actividad, NuevaActividad } from '../../models/Actividad';
import { ActivityType } from '../../models/ActivityType';
import { ActivityService } from '../../services/activity';
import { ActivityTypeService } from '../../services/activity-type';
import { MonitorService } from '../../services/monitor';
import { FormularioActividad } from './formulario-actividad';

describe('FormularioActividad', () => {
  let component: FormularioActividad;
  let fixture: ComponentFixture<FormularioActividad>;
  const createCalls: NuevaActividad[] = [];
  const tiposActividad = [
    { id: 1, name: 'BodyPump', numberMonitors: 2 },
    { id: 2, name: 'Spinning', numberMonitors: 1 },
    { id: 3, name: 'Yoga', numberMonitors: 1 },
  ];

  beforeEach(async () => {
    createCalls.length = 0;
    await TestBed.configureTestingModule({
      imports: [FormularioActividad],
      providers: [
        {
          provide: ActivityService,
          useValue: {
            create: (actividad: NuevaActividad) => {
              createCalls.push(actividad);
              return of(new Actividad(
                7,
                new ActivityType(1, 'BodyPump', 2),
                [1, 2],
                '2026-12-15T10:30:00',
                '2026-12-15T13:30:00',
              ));
            },
          },
        },
        { provide: ActivityTypeService, useValue: { getAll: () => of(tiposActividad) } },
        {
          provide: MonitorService,
          useValue: { getAll: () => of([{ id: 1, name: 'Monitor 1' }, { id: 2, name: 'Monitor 2' }]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioActividad);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('fechaInicio', '2026-12-15T10:30:00');
    fixture.componentRef.setInput('fechaFin', '2026-12-15T13:30:00');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the activity types returned by the service', () => {
    const options = Array.from(
      fixture.nativeElement.querySelectorAll('select[formControlName="tipoActividad"] option')
    ) as HTMLOptionElement[];

    expect(options.map((option) => option.textContent?.trim())).toEqual([
      'Tipo Actividad',
      'BodyPump',
      'Spinning',
      'Yoga',
    ]);
  });

  it('sends the selected values to the activity service and emits the saved activity', () => {
    component.formulario.patchValue({
      tipoActividad: '1',
      monitor1: '1',
      monitorN: '2',
    });

    let actividadCreada: Actividad | undefined;
    component.actividadCreada.subscribe((actividad) => {
      actividadCreada = actividad;
    });

    component.guardar();

    expect(createCalls).toEqual([{
      activity_type_id: 1,
      monitors_id: [1, 2],
      date_start: '2026-12-15T10:30:00',
      date_end: '2026-12-15T13:30:00',
    }]);
    expect(actividadCreada?.id).toBe(7);
  });
});
