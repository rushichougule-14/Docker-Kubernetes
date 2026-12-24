import { Component, OnInit } from '@angular/core';
import { EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { Student, StudentRequest } from './models/student.model';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Student Management';
  angularVersion = '14';
  backendTechnology = '.NET Web API';
  students: Student[] = [];
  selectedStudent: Student | null = null;
  searchId: string | null = null;
  isLoading = false;
  isSaving = false;
  isFetching = false;
  isDeleting = false;
  successMessage = '';
  errorMessage = '';
  newStudent: StudentRequest = this.emptyStudent();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(clearMessages = true): void {
    this.isLoading = true;
    if (clearMessages) {
      this.clearMessages();
    }
    this.studentService.getAll().pipe(
      catchError(error => {
        this.setError(error);
        return EMPTY;
      }),
      finalize(() => this.isLoading = false)
    ).subscribe(students => {
      this.students = students ?? [];
    });
  }

  addStudent(): void {
    if (!this.newStudent.Name?.trim() || !this.newStudent.Course?.trim() || this.newStudent.Age < 1) {
      this.errorMessage = 'Please enter a valid name, course and age.';
      return;
    }

    this.isSaving = true;
    this.clearMessages();
    this.studentService.add({
      ...this.newStudent,
      Name: this.newStudent.Name.trim(),
      Course: this.newStudent.Course.trim()
    }).pipe(
      catchError(error => {
        this.setError(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving = false)
    ).subscribe(() => {
      this.successMessage = 'Student added successfully.';
      this.newStudent = this.emptyStudent();
      this.closeModal('addStudentModal');
      this.loadStudents(false);
    });
  }

  getStudentById(): void {
    const id = this.searchId?.trim();
    if (!id) {
      this.errorMessage = 'Enter a student ID.';
      return;
    }
    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      this.errorMessage = 'Enter a valid 24-character MongoDB ID.';
      return;
    }

    this.isFetching = true;
    this.selectedStudent = null;
    this.studentService.getById(id).pipe(
      catchError(error => {
        this.setError(error);
        return EMPTY;
      }),
      finalize(() => this.isFetching = false)
    ).subscribe(student => {
      this.selectedStudent = student;
      this.successMessage = `Student ${student.Id} loaded successfully.`;
    });
  }

  deleteStudent(student: Student): void {
    if (!window.confirm(`Delete ${student.Name} (ID ${student.Id})?`)) {
      return;
    }

    this.isDeleting = true;
    this.clearMessages();
    this.studentService.delete(student.Id).pipe(
      catchError(error => {
        this.setError(error);
        return EMPTY;
      }),
      finalize(() => this.isDeleting = false)
    ).subscribe(() => {
      this.successMessage = `${student.Name} deleted successfully.`;
      this.loadStudents(false);
    });
  }

  resetAddForm(): void {
    this.newStudent = this.emptyStudent();
  }

  private emptyStudent(): StudentRequest {
    return { Name: '', Age: 18, Course: '' };
  }

  private closeModal(id: string): void {
    const modal = document.getElementById(id);
    const closeButton = modal?.querySelector<HTMLButtonElement>('[data-bs-dismiss="modal"]');
    closeButton?.click();
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private setError(error: { status?: number; error?: string | { message?: string }; message?: string }): void {
    if (error.status === 404) {
      this.errorMessage = 'Student not found.';
      return;
    }
    if (typeof error.error === 'string') {
      this.errorMessage = error.error;
      return;
    }
    const backendMessage = typeof error.error === 'object' ? error.error?.message : undefined;
    this.errorMessage = backendMessage || error.message || 'Unable to communicate with the backend.';
  }
}
