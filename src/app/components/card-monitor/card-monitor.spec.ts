import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Monitor } from '../../models/Monitors';
import { CardMonitor } from './card-monitor';

describe('CardMonitor', () => {
  let component: CardMonitor;
  let fixture: ComponentFixture<CardMonitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardMonitor],
    }).compileComponents();

    fixture = TestBed.createComponent(CardMonitor);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('monitor', new Monitor(1, 'Monitor', '', '', ''));
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits the monitor ID when the delete button is clicked', () => {
    fixture.componentRef.setInput('monitor', new Monitor(42, 'Monitor', '', '', ''));
    fixture.detectChanges();

    let monitorId: number | undefined;
    component.eliminarMonitor.subscribe((id) => {
      monitorId = id;
    });

    const deleteButton = fixture.nativeElement.querySelector(
      'button[aria-label="Eliminar monitor"]'
    ) as HTMLButtonElement;
    deleteButton.click();

    expect(monitorId).toBe(42);
  });
});
