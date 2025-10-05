import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LoadingComponent } from '../../shared/components/loading/loading';
import { ClienteService } from '../../core/services/cliente/cliente-service';
import { ToastService } from '../../core/services/toast/toast-service';
import { CreateClienteDto, UpdateClienteDto } from '../../core/models/clientes';

@Component({
  selector: 'app-clientes-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LoadingComponent],
  templateUrl: './clientes-form.html',
  styleUrls: ['./clientes-form.css']
})
export class ClientesFormComponent implements OnInit {
  clienteForm!: FormGroup;
  isLoading = false;
  isEditMode = false;
  clienteId: number | null = null;
  activado: boolean = true;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private toastService: ToastService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.clienteId = +params['id'];
        this.loadCliente(this.clienteId);
      }
    });
  }

  initForm() {
    this.clienteForm = this.fb.group({
      ruc: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11), Validators.pattern('^[0-9]*$')]],
      razonSocial: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      telefonoContacto: ['', [Validators.pattern('^[0-9]{7,15}$')]],
      correoContacto: ['', [Validators.email]],
      direccion: ['', [Validators.maxLength(500)]],
      activate: [true]
    });
  }

  loadCliente(id: number) {
    this.isLoading = true;
    (this.clienteService.getById(id)).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.clienteForm.patchValue({
            ruc: response.data.ruc,
            razonSocial: response.data.razonSocial,
            telefonoContacto: response.data.telefonoContacto || '',
            correoContacto: response.data.correoContacto || '',
            direccion: response.data.direccion || '',
            activate : response.data.activate === 1 ? true : false
          });
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.toastService.error('Error al cargar el cliente');
        console.error('Error:', error);
        this.isLoading = false;
        this.router.navigate(['/clientes']);
      }
    });
  }

  onSubmit() {
    if (this.clienteForm.invalid) {
      this.markFormGroupTouched(this.clienteForm);
      this.toastService.warning('Por favor, completa todos los campos requeridos correctamente');
      return;
    }

    this.isLoading = true;

    if (this.isEditMode && this.clienteId) {
      this.updateCliente();
    } else {
      this.createCliente();
    }
  }

  createCliente() {
    const clienteData: CreateClienteDto = {
      ruc: this.clienteForm.value.ruc,
      razonSocial: this.clienteForm.value.razonSocial,
      telefonoContacto: this.clienteForm.value.telefonoContacto || undefined,
      correoContacto: this.clienteForm.value.correoContacto || undefined,
      direccion: this.clienteForm.value.direccion || undefined
    };

    (this.clienteService.create(clienteData)).subscribe({
      next: (response) => {
        if (response.success) {
          this.toastService.success('Cliente creado correctamente');
          this.router.navigate(['/clientes']);
        }
      },
      error: (error) => {
        const errorMessage = error.error?.error?.error || 'Error al crear el cliente';
        this.toastService.error(errorMessage);
        console.error('Error:', error);
        this.isLoading = false;
      }
    });
  }

  updateCliente() {
    if (!this.clienteId) return;
    let activo = this.clienteForm.value.activate ? 1 : 0;

    const clienteData: UpdateClienteDto = {
      ruc: this.clienteForm.value.ruc,
      razonSocial: this.clienteForm.value.razonSocial,
      telefonoContacto: this.clienteForm.value.telefonoContacto || undefined,
      correoContacto: this.clienteForm.value.correoContacto || undefined,
      direccion: this.clienteForm.value.direccion || undefined,
      activate: activo
    };

    (this.clienteService.update(this.clienteId, clienteData)).subscribe({
      next: (response) => {
      if (response.success) {
        this.toastService.success('Cliente actualizado correctamente');
        this.router.navigate(['/clientes']);
      } else {
        // Si success es false, lanzar error para que lo maneje el bloque error
        throw response;
      }
      },
      error: (error) => {
      const errorMessage = error.error?.error?.error || error.message || 'Error al actualizar el cliente';
      this.toastService.error(errorMessage);
      console.error('Error:', error);
      this.isLoading = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/clientes']);
  }

  // Helpers para validación
  isFieldInvalid(fieldName: string): boolean {
    const field = this.clienteForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.clienteForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return 'Este campo es requerido';
      if (field.errors['minlength']) return `Mínimo ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['maxlength']) return `Máximo ${field.errors['maxlength'].requiredLength} caracteres`;
      if (field.errors['pattern']) {
        if (fieldName === 'ruc') return 'El RUC debe contener solo números';
        if (fieldName === 'telefonoContacto') return 'El teléfono debe contener entre 7 y 15 dígitos';
      }
      if (field.errors['email']) return 'Ingrese un correo válido';
    }
    return '';
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}