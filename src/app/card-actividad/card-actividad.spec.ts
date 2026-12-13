import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CardActividad } from './card-actividad';
import { MonitorService } from '../services/monitor';
import { Actividad } from '../models/Actividad';
import { ActivityType } from '../models/ActivityType';

describe('CardActividad', () => {
  let component: CardActividad;
  let fixture: ComponentFixture<CardActividad>;
  const monitores = [
    { id: 1, name: 'Monitor uno', email: '', phone: '', photo: '' },
    { id: 2, name: 'Monitor dos', email: '', phone: '', photo: '' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardActividad],
      providers: [
        {
          provide: MonitorService,
          useValue: { getAll: () => of(monitores) },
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
});
