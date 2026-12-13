import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  actividadesActiva = true;
  monitoresActivo = false;

  seleccionarSeccion(seccion: 'actividades' | 'monitores'): void {
    if (seccion === 'actividades') {
      this.actividadesActiva = true;
      this.monitoresActivo = false;
    } else if (seccion === 'monitores') {
      this.actividadesActiva = false;
      this.monitoresActivo = true;
    }
  }
}
