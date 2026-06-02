import { ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

type Employee = {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  role: string;
  status: '' | 'Active' | 'Inactive';
  phone?: string;
  joiningDate: string;
};

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnDestroy {
  showAddModal = false;
  formSubmitted = false;
  isEditMode = false;
  editingIndex: number | null = null;

  roleOptions = ['Admin', 'Project Manager', 'Developer', 'Designer', 'Team Leader', 'HR', 'QA'];
  statusOptions: Array<'Active' | 'Inactive'> = ['Active', 'Inactive'];

  employees: Employee[] = [
    {
      id: '001',
      name: 'Vignesh',
      gender: 'Male',
      email: 'vignesh@gmail.com',
      role: 'Frontend Developer',
      status: 'Active',
      joiningDate: '2024-01-10',
    },
    {
      id: '002',
      name: 'Tamil',
      gender: 'Male',
      email: 'tamil@gmail.com',
      role: 'Team Leader',
      status: 'Active',
      joiningDate: '2023-12-01',
    },
    {
      id: '003',
      name: 'Aravindh',
      gender: 'Male',
      email: 'aravindh@gmail.com',
      role: 'Developer',
      status: 'Active',
      joiningDate: '2022-06-15',
    },
    {
      id: '004',
      name: 'Samantha',
      gender: 'Female',
      email: 'samantha@gmail.com',
      role: 'HR',
      status: 'Active',
      joiningDate: '2022-06-15',
    },

    {
      id: '005',
      name: 'Gowtham',
      gender: 'Male',
      email: 'gowtham@gmail.com',
      role: 'QA',
      status: 'Active',
      joiningDate: '2026-01-19',
    },
     {
      id: '006',
      name: 'Keerthivasan',
      gender: 'Male',
      email: 'keerthi@gmail.com',
      role: 'Backend Developer',
      status: 'Active',
      joiningDate: '2026-01-19',
    },

    {
      id: '007',
      name: 'Sulaiman',
      gender: 'Male',
      email: 'sulaiman@gmail.com',
      role: 'QA',
      status: 'Active',
      joiningDate: '2026-02-25',
    },
  ];

  showDeleteModal = false;
  employeeToDelete: Employee | null = null;
  showToast = false;
  isDeleteToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  newEmployee: Employee = this.getEmptyEmployee();

  getEmptyEmployee(): Employee {
    return {
      id: '',
      name: '',
      gender: 'Male',
      email: '',
      role: '',
      status: '',
      phone: '',
      joiningDate: '',
    };
  }

  private triggerToast(message: string, type: 'success' | 'error') {
    this.toastMessage = message;
    this.toastType = type;
    this.isDeleteToast = message === 'Employee Deleted Successfully!' && type === 'error';
    this.showToast = true;

    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    const durationMs = this.isDeleteToast ? 2000 : 1500;

    this.toastTimer = setTimeout(() => {
      this.showToast = false;
      this.isDeleteToast = false;
      this.toastTimer = null;
      this.cdr.detectChanges();
    }, durationMs);
  }

  onToastAnimationEnd() {
    if (!this.isDeleteToast) return;
    this.showToast = false;
    this.isDeleteToast = false;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }

  onAddEmployee() {
    this.showAddModal = true;
    this.formSubmitted = false;
    this.isEditMode = false;
    this.editingIndex = null;
    this.newEmployee = this.getEmptyEmployee();
  }

  onEdit(emp: Employee, index: number) {
    this.showAddModal = true;
    this.formSubmitted = false;
    this.isEditMode = true;
    this.editingIndex = index;
    this.newEmployee = { ...emp };
  }

  onCancelAdd() {
    this.showAddModal = false;
    this.formSubmitted = false;
    this.isEditMode = false;
    this.editingIndex = null;
  }

  onSaveEmployee(form: NgForm) {
    this.formSubmitted = true;
    if (form.invalid) return;

    const employeeData: Employee = {
      ...this.newEmployee,
      id: this.newEmployee.id.trim(),
      name: this.newEmployee.name.trim(),
      email: this.newEmployee.email.trim(),
      phone: this.newEmployee.phone?.trim(),
    };

    if (this.isEditMode && this.editingIndex !== null) {
      this.employees[this.editingIndex] = employeeData;
      this.employees = [...this.employees];
    } else {
      this.employees = [...this.employees, employeeData];
      this.triggerToast('Employee Added Successfully!', 'success');
    }

    this.showAddModal = false;
    this.formSubmitted = false;
    this.isEditMode = false;
    this.editingIndex = null;
    this.newEmployee = this.getEmptyEmployee();
  }

  onDelete(id: string) {
    this.employeeToDelete = this.employees.find((emp) => emp.id === id) || null;
    this.showDeleteModal = true;
  }

  confirmDelete() {
    if (!this.employeeToDelete) return;

    this.employees = this.employees.filter((emp) => emp.id !== this.employeeToDelete!.id);
    this.showDeleteModal = false;
    this.employeeToDelete = null;
    this.triggerToast('Employee Deleted Successfully!', 'error');
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.employeeToDelete = null;
  }

  ngOnDestroy() {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }
}
