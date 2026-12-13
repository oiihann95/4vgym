import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Monitor } from '../../models/Monitors';
import { MonitorService } from '../../services/monitor';
import { FormularioMonitor } from './formulario-monitor';

describe('FormularioMonitor', () => {
  let component: FormularioMonitor;
  let fixture: ComponentFixture<FormularioMonitor>;
  const creaciones: Monitor[] = [];

  beforeEach(async () => {
    creaciones.length = 0;
    await TestBed.configureTestingModule({
      imports: [FormularioMonitor],
      providers: [{
        provide: MonitorService,
        useValue: {
          create: (monitor: Monitor) => {
            creaciones.push(monitor);
            return of({ ...monitor, id: 3 });
          },
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioMonitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('creates a monitor from the popup form and emits the saved monitor', () => {
    component.formulario.setValue({
      nombre: '  Alex Monitor  ',
      email: ' alex@example.com ',
      telefono: ' 612345678 ',
    });
    let monitorGuardado: Monitor | undefined;
    component.monitorCreado.subscribe((monitor) => {
      monitorGuardado = monitor;
    });

    component.guardarMonitor();

    expect(creaciones).toEqual([
      new Monitor(0, 'Alex Monitor', 'alex@example.com', '612345678', ''),
    ]);
    expect(monitorGuardado?.id).toBe(3);
  });

  it('requires a monitor name', () => {
    component.formulario.setValue({ nombre: '  ', email: '', telefono: '' });

    component.guardarMonitor();

    expect(creaciones).toHaveLength(0);
    expect(component.mensajeError).toBe('El nombre del monitor es obligatorio.');
  });
});
