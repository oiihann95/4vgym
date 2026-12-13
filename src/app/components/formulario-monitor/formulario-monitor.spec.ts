import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioMonitor } from './formulario-monitor';

describe('FormularioMonitor', () => {
  let component: FormularioMonitor;
  let fixture: ComponentFixture<FormularioMonitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioMonitor],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioMonitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
