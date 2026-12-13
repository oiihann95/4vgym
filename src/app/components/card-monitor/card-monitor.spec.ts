import { ComponentFixture, TestBed } from '@angular/core/testing';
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
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
