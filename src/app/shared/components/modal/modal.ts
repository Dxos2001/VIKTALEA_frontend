import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrls: ['./modal.css']
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = 'Confirmación';
  @Input() message: string = '¿Estás seguro de realizar esta acción?';
  @Input() confirmText: string = 'Confirmar';
  @Input() cancelText: string = 'Cancelar';
  @Input() type: 'danger' | 'warning' | 'info' = 'info';
  @Input() showCloseButton: boolean = true;
  @Input() showCancelButton: boolean = true;

  // ✅ Cambiado de 'confirmed' a 'confirm' para que coincida con el HTML
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  onConfirm() {
    this.confirm.emit();
    this.isOpen = false;
  }

  onCancel() {
    this.cancel.emit();
    this.isOpen = false;
  }

  onClose() {
    this.close.emit();
    this.isOpen = false;
  }

  onBackdropClick(event: MouseEvent) {
    if (this.showCloseButton) {
      this.onClose();
    }
  }

  getConfirmButtonClasses(): string {
    switch (this.type) {
      case 'danger':
        return 'bg-red-600 hover:bg-red-700 focus:ring-red-500 shadow-red-600/30';
      case 'warning':
        return 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500 shadow-yellow-600/30';
      case 'info':
        return 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 shadow-blue-600/30';
      default:
        return 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 shadow-blue-600/30';
    }
  }
}