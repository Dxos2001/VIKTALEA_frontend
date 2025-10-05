
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../../core/services/toast/toast-service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.html',
  styleUrl: './toast.css'
})
export class ToastComponent implements OnInit {
  toasts: Toast[] = [];
 

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  getToastClasses(type: Toast['type']): string {
    const baseClasses = 'border-l-4 ';
    switch (type) {
      case 'success':
        return baseClasses + 'bg-green-50 border-green-500 text-green-800';
      case 'error':
        return baseClasses + 'bg-red-50 border-red-500 text-red-800';
      case 'warning':
        return baseClasses + 'bg-yellow-50 border-yellow-500 text-yellow-800';
      case 'info':
        return baseClasses + 'bg-blue-50 border-blue-500 text-blue-800';
      default:
        return baseClasses + 'bg-gray-50 border-gray-500 text-gray-800';
    }
  }

  closeToast(id: number) {
    this.toastService.remove(id);
  }
}
