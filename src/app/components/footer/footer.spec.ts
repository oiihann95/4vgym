import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

@Component({ template: '' })
class RouteStub {}

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [
        provideRouter([
          { path: 'Actividades', component: RouteStub },
          { path: 'Monitores', component: RouteStub },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should activate Actividades by default and switch the active style on click', () => {
    const links: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('a');

    expect(links[0].classList).toContain('seleccionado');
    expect(links[1].classList).not.toContain('seleccionado');

    links[1].click();
    fixture.detectChanges();

    expect(links[0].classList).not.toContain('seleccionado');
    expect(links[1].classList).toContain('seleccionado');

    links[0].click();
    fixture.detectChanges();

    expect(links[0].classList).toContain('seleccionado');
    expect(links[1].classList).not.toContain('seleccionado');
  });
});
