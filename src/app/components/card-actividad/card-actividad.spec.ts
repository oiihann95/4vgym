import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ActivityType } from '../../models/ActivityType';
import { Monitor } from '../../models/Monitors';
import { ActivityTypeService } from '../../services/activity-type';
import { MonitorService } from '../../services/monitor';
import { CardActividad } from './card-actividad';

describe('CardActividad', () => {
  let component: CardActividad;
  let fixture: ComponentFixture<CardActividad>;
  let monitorResponse: Subject<Monitor[]> | null = null;
  const monitores = [
    { id: 1, name: 'Monitor uno', email: '', phone: '', photo: '' },
    { id: 2, name: 'Monitor dos', email: '', phone: '', photo: '' },
  ];

  beforeEach(async () => {
    monitorResponse = null;
    await TestBed.configureTestingModule({
      imports: [CardActividad],
      providers: [
        {
          provide: MonitorService,
          useValue: { getAll: () => monitorResponse ?? of(monitores) },
        },
        {
          provide: ActivityTypeService,
          useValue: { getAll: () => of([new ActivityType(1, 'Yoga', 1)]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CardActividad);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('loads the monitors assigned to its activity', () => {
    fixture.componentRef.setInput(
      'actividad',
      {
        id: 1,
        activity_type: new ActivityType(1, 'Yoga', 1),
        monitors_id: ['2'],
        date_start: '2026-12-15T10:10:00',
        date_end: '2026-12-15T11:11:30',
      },
    );

    fixture.detectChanges();

    expect(component.monitores).toEqual([monitores[1]]);
  });

  it('accepts monitor IDs in camelCase activity data', () => {
    fixture.componentRef.setInput('actividad', {
      id: 1,
      activity_type: new ActivityType(1, 'Yoga', 1),
      monitorsId: ['2'],
      date_start: '2026-12-15T10:10:00',
      date_end: '2026-12-15T11:11:30',
    });

    fixture.detectChanges();

    expect(component.monitores).toEqual([monitores[1]]);
  });

  it('updates the card when monitors load asynchronously', async () => {
    monitorResponse = new Subject<Monitor[]>();
    fixture.componentRef.setInput('actividad', {
      id: 1,
      activity_type: new ActivityType(1, 'Yoga', 1),
      monitors_id: [1],
      date_start: '2026-12-15T10:10:00',
      date_end: '2026-12-15T11:11:30',
    });

    fixture.detectChanges();
    monitorResponse.next(monitores);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Monitor uno');
  });

  it('emits the activity to delete when its trash button is clicked', () => {
    const actividad = {
      id: 1,
      activity_type: new ActivityType(1, 'Yoga', 1),
      monitors_id: [1],
      date_start: '2026-12-15T10:10:00',
      date_end: '2026-12-15T11:11:30',
    };
    const emitSpy = vi.spyOn(component.actividadEliminada, 'emit');
    fixture.componentRef.setInput('actividad', actividad);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('[aria-label="Eliminar actividad"]').click();

    expect(emitSpy).toHaveBeenCalledWith(actividad);
  });
});
