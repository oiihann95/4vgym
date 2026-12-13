import { Routes } from '@angular/router';
import { Actividades } from "./actividades/actividades";
export const routes: Routes = [
    { path: "", redirectTo: "actividades", pathMatch: "full" },
    { path: "actividades", component: Actividades, title: "Actividades" }
];
