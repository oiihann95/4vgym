import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CardMonitor } from '../components/card-monitor/card-monitor';
import { Monitor } from '../models/Monitors';
import { MonitorService } from '../services/monitor';
import { FormularioMonitor } from '../components/formulario-monitor/formulario-monitor';

@Component({
  imports: [CardMonitor, FormularioMonitor],
  selector: 'app-monitores',
  styleUrl: './monitores.scss',
  templateUrl: './monitores.html',
})
export class Monitores implements OnInit {
  private readonly monitoresPorPagina = 3;
  private terminoBusqueda = '';
  private indiceInicio = 0;

  constructor(
    private monitorService: MonitorService,
    private changeDetector: ChangeDetectorRef,
  ) { }

  monitores: Monitor[] = [];
  monitoresVisibles: Monitor[] = [];

  ngOnInit(): void {
    this.monitorService.getAll().subscribe({
      next: (monitores) => {
        this.monitores = monitores;
        this.actualizarMonitoresVisibles();
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        console.error('No se pudieron cargar los monitores.', error);
      },
    });
  }

  buscar(event: Event): void {
    this.terminoBusqueda = (event.target as HTMLInputElement).value
      .trim()
      .toLocaleLowerCase();
    this.indiceInicio = 0;
    this.actualizarMonitoresVisibles();
  }

  anterior(): void {
    this.indiceInicio = Math.max(0, this.indiceInicio - this.monitoresPorPagina);
    this.actualizarMonitoresVisibles();
  }

  siguiente(): void {
    const monitoresFiltrados = this.obtenerMonitoresFiltrados();
    if (this.indiceInicio + this.monitoresPorPagina < monitoresFiltrados.length) {
      this.indiceInicio += this.monitoresPorPagina;
      this.actualizarMonitoresVisibles();
    }
  }

  eliminarMonitor(id: number): void {
    this.monitorService.delete(id).subscribe({
      next: () => {
        this.monitores = this.monitores.filter((monitor) => monitor.id !== id);
        const totalFiltrado = this.obtenerMonitoresFiltrados().length;
        const ultimaPaginaInicio = Math.max(
          0,
          Math.floor((totalFiltrado - 1) / this.monitoresPorPagina) * this.monitoresPorPagina
        );
        this.indiceInicio = Math.min(this.indiceInicio, ultimaPaginaInicio);
        this.actualizarMonitoresVisibles();
        this.changeDetector.markForCheck();
      },
      error: (error: unknown) => {
        console.error(`No se pudo eliminar el monitor ${id}.`, error);
      },
    });
  }

  agregarMonitor(monitor: Monitor): void {
    this.monitores = [...this.monitores, monitor];

    const coincideConBusqueda = [monitor.name]
      .some((name) => name.toLocaleLowerCase().includes(this.terminoBusqueda));
    if (coincideConBusqueda) {
      const totalFiltrado = this.obtenerMonitoresFiltrados().length;
      this.indiceInicio = Math.floor((totalFiltrado - 1) / this.monitoresPorPagina)
        * this.monitoresPorPagina;
    }

    this.actualizarMonitoresVisibles();
    this.changeDetector.markForCheck();
  }

  get puedeIrAnterior(): boolean {
    return this.indiceInicio > 0;
  }

  get puedeIrSiguiente(): boolean {
    return this.indiceInicio + this.monitoresPorPagina < this.obtenerMonitoresFiltrados().length;
  }

  private obtenerMonitoresFiltrados(): Monitor[] {
    if (!this.terminoBusqueda) {
      return this.monitores;
    }

    return this.monitores.filter((monitor) =>
      [monitor.name, monitor.email, monitor.phone]
        .some((dato) => dato.toLocaleLowerCase().includes(this.terminoBusqueda))
    );
  }

  private actualizarMonitoresVisibles(): void {
    this.monitoresVisibles = this.obtenerMonitoresFiltrados().slice(
      this.indiceInicio,
      this.indiceInicio + this.monitoresPorPagina
    );
  }


  mostrarModal = false;

  abrirModal() {
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}
