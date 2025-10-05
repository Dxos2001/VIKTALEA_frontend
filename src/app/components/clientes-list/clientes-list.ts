import { CommonModule } from '@angular/common';
import { Component, NgZone, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LoadingComponent } from '../../shared/components/loading/loading';
import { ModalComponent } from '../../shared/components/modal/modal';
import { Clientes, ClienteSearchParams } from '../../core/models/clientes';
import { ClienteService } from '../../core/services/cliente/cliente-service';
import { ToastService } from '../../core/services/toast/toast-service';

@Component({
  selector: 'app-clientes-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, LoadingComponent, ModalComponent],
  templateUrl: './clientes-list.html',
  styleUrl: './clientes-list.css'
})
export class ClientesListComponent implements OnInit {
  clientes: Clientes[] = [];
  isLoading = false;
  searchRuc = '';
  searchRazonSocial = '';
  
  page = 1;
  pageSize = 10;
  totalPages = 0;
  totalRecords = 0;
  active = 0; // 1 para activos, 0 para inactivos

  showDeleteModal = false;
  showActivateModal = false;
  clienteToDelete: Clientes | null = null;

  Math = Math;

  constructor(
    private clienteService: ClienteService, 
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.loadClientes();
  }

  loadClientes() {
    this.isLoading = true;
    (this.clienteService.getAll(this.page, this.pageSize, this.active)).subscribe((data)=>{
      if (data.success && data.data) {
        this.clientes = data.data;
        if (data.pagination) {
          this.page = data.pagination.page;
          this.pageSize = data.pagination.pageSize;
          this.totalPages = data.pagination.totalPages;
          this.totalRecords = data.pagination.totalRecords;
        }
        this.isLoading = false;
      }
    });
  }

  onSubmitSearch() {
    this.page = 1;
    this.searchClientes();
  }
  
  
  searchClientes() {  
  if (!this.searchRuc && !this.searchRazonSocial) {
    this.loadClientes();
    return;
  }

  this.isLoading = true;
  const params: ClienteSearchParams = {
    ruc: this.searchRuc || undefined,
    razonSocial: this.searchRazonSocial || undefined,
    page: this.page,
    pageSize: this.pageSize
  };

  (this.clienteService.search(params)).subscribe((data) => {
    if (data.success && data.data) {
      this.clientes = data.data;
      if (data.pagination) {
        this.page = data.pagination.page;
        this.pageSize = data.pagination.pageSize;
        this.totalPages = data.pagination.totalPages;
        this.totalRecords = data.pagination.totalRecords;
      }
      this.isLoading = false;
    }});
}
  onPageSizeChange() {
    this.page = 1;
    if (this.searchRuc || this.searchRazonSocial) {
      this.searchClientes();
    } else {
      this.searchClientes();
    }
  }

  clearSearch() {
    this.searchRuc = '';
    this.searchRazonSocial = '';
    this.page = 1;
    this.searchClientes();
  }

  openDeleteModal(cliente: Clientes) {
    this.clienteToDelete = cliente;
    this.showDeleteModal = true;
  }
  openActivateModal(cliente: Clientes) {
    this.clienteToDelete = cliente;
    this.showActivateModal = true;
  }

  confirmDelete() {
    if (!this.clienteToDelete?.id) return;

    this.isLoading = true;
    this.clienteService.delete(this.clienteToDelete.id).subscribe((data)=>{
      console.log(data);
      if (data) {
        this.toastService.success('Cliente eliminado correctamente');
        this.searchClientes();
        this.isLoading = false;
      }
    });
  }

  confirmActivate() {
    if (!this.clienteToDelete?.id) return;

    this.isLoading = true;
    this.clienteService.activate(this.clienteToDelete.id).subscribe((data)=>{
      if (data) {
        this.toastService.success('Cliente activado correctamente');
        this.searchClientes();
        this.isLoading = false;
      }
    });
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.clienteToDelete = null;
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
    if (this.searchRuc || this.searchRazonSocial) {
      this.searchClientes();
    } else {
      this.loadClientes();
    }
  }

  get paginationArray(): number[] {
    const maxVisible = 7;
    if (this.totalPages <= maxVisible) {
      return Array.from({ length: this.totalPages }, (_, i) => i + 1);
    }

    const pages: number[] = [];
    const halfVisible = Math.floor(maxVisible / 2);
    
    let start = Math.max(1, this.page - halfVisible);
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  }
}