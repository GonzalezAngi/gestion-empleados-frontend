import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../empleado';
import { EmpleadoService } from '../empleado.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrar-empleado',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registrar-empleado.component.html',
  styleUrls: ['./registrar-empleado.component.css']
})
export class RegistrarEmpleadoComponent implements OnInit {
  empleado: Empleado = new Empleado();
  constructor(private empleadoService: EmpleadoService, private router: Router) { }

  ngOnInit(): void {
    console.log(this.empleado);
  }

  onSubmit(): void {
    this.empleadoService.registrarEmpleado(this.empleado).subscribe({
      next: () => this.router.navigate(['empleados']),
      error: err => console.error('Error registrando empleado', err)
    });
  }

}
