import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Monitor } from '../models/Monitors';
import { MonitorService } from '../services/monitor';
import { Monitores } from './monitores';

describe('Monitores', () => {
  let component: Monitores;
  let fixture: ComponentFixture<Monitores>;
  const eliminados: number[] = [];
  const monitores = Array.from({ length: 5 }, (_, index) =>
    new Monitor(index + 1, `Monitor ${index + 1}`, `monitor${index + 1}@test.com`, `${600000000 + index}`, '')
  );

  beforeEach(async () => {
    eliminados.length = 0;
    await TestBed.configureTestingModule({
      imports: [Monitores],
      providers: [{
        provide: MonitorService,
        useValue: {
          getAll: () => of(monitores),
          delete: (id: number) => {
            eliminados.push(id);
            return of(void 0);
          },
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(Monitores);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows three monitors per page and navigates to the next page', () => {
    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([1, 2, 3]);
    expect(component.puedeIrAnterior).toBe(false);
    expect(component.puedeIrSiguiente).toBe(true);

    component.siguiente();

    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([4, 5]);
    expect(component.puedeIrSiguiente).toBe(false);
  });

  it('filters monitors and resets to the first page', () => {
    component.siguiente();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'monitor 2';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([2]);
    expect(component.puedeIrAnterior).toBe(false);
  });

  it('removes a monitor after the server confirms and keeps pagination in range', () => {
    component.siguiente();

    component.eliminarMonitor(5);
    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([4]);

    component.eliminarMonitor(4);
    expect(eliminados).toEqual([5, 4]);
    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([1, 2, 3]);
    expect(component.puedeIrSiguiente).toBe(false);
  });

  it('adds a created monitor and shows the page containing it', () => {
    const monitorNuevo = new Monitor(6, 'Nuevo monitor', 'nuevo@test.com', '612345678', '');

    component.agregarMonitor(monitorNuevo);

    expect(component.monitores).toContain(monitorNuevo);
    expect(component.monitoresVisibles.map((monitor) => monitor.id)).toEqual([4, 5, 6]);
  });
});
