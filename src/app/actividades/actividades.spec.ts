import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Actividades } from './actividades';

describe('Actividades', () => {
  let component: Actividades;
  let fixture: ComponentFixture<Actividades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Actividades],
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
});
