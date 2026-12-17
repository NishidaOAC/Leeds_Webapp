import { Component, inject, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatTabChangeEvent, MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { Router, ActivatedRoute } from '@angular/router';
import { UsersServices } from '../users.service';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { AddUser } from "./add-user/add-user";
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

@Component({
  selector: 'app-users-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatTooltipModule,
    AddUser,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
  standalone: true
})
export class UsersList {
  users: any[] = [];
  loading = true;
  dataSource1 = new MatTableDataSource<any>([]);
  displayedColumns1 = ['user', 'username', 'role', 'actions'];
  constructor(private ps: UsersServices, private router: Router) {}

  ngOnInit() {
    this.load();
    this.route.queryParams.subscribe((params) => {
      if (params['openReset'] === 'true' && params['resetUserId']) {
        const userId = Number(params['resetUserId']);
        const empNo = params['empNo'] || '';
        const username = params['username'] || '';
        this.resetPassword(userId, empNo, username);

        // Remove query parameters from the active URL without navigating away
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: {},
          replaceUrl: true
        });
      }
    });
  }

  onTabChange(event: MatTabChangeEvent): void {
    if(!this.isEdit) this.selectedUser = null;
    this.isEdit = false;
  }

  applyFilter(event: Event) {
    this.search = (event.target as HTMLInputElement).value.trim();
    this.pageIndex = 1;
    this.load();
  }

  clearSearch(input: HTMLInputElement): void {
    input.value = '';
    this.search = '';
    this.pageIndex = 1;
    this.load();
  }

  getInitials(name?: string): string {
    if (!name) return 'U';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  totalRecords = 0;
  pageSize = 10;
  pageIndex = 1;
  search = '';
  isLoading = false;
  ngAfterViewInit() {
    this.load();
  }

  load() {
    this.isLoading = true;
    this.ps.getAllUsers(this.pageIndex, this.pageSize, this.search).subscribe({
      next: (res: any) => {
        this.users = res?.items || [];
        this.dataSource1 = this.users as any;
        this.totalRecords = res?.count ?? this.users.length;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: any) {
    this.pageIndex = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.load();
  }


  edit(user: any) {
    this.router.navigate([`/users/${user.id}/edit`]);
  }


  viewVisits(user: any) {
    this.router.navigate([`/visits`], { queryParams: { userId: user.id } });
  }

  private route = inject(ActivatedRoute);
  openUser(row: any) {
    this.router.navigate(['../visit', row.id], { relativeTo: this.route });
  }

  selectedUser: any = null
  @ViewChild(MatTabGroup) tabGroup!: MatTabGroup;
  isEdit: boolean = false;
  editUser(row: any) {
    this.isEdit = true;
    this.selectedUser = row;
    this.tabGroup.selectedIndex = 1; // 🟢 switch to the 2nd tab
  }

  private snackBar = inject(MatSnackBar);
  deleteUser(row: any) {
    if (confirm(`Are you sure you want to delete ${row.name}?`)) {
      this.ps.deleteUser(row.id).subscribe({
        next: () => {
          this.load();
          this.snackBar.open('User deleted successfully', 'Close', { duration: 3000 });
        },
        error: (err) => {
          this.snackBar.open('Error deleting user', 'Close', { duration: 3000 });
        },
      });
    }
  }

  onFormSaved(){
    this.tabGroup.selectedIndex = 0;
    this.load()
  }
  
  private dialog = inject(MatDialog);
  dialogSub!: Subscription;
  resetPassword(id: number, empNo: string, username: string){
    if (this.dialog.openDialogs.some(d => d.componentInstance instanceof ResetPasswordComponent)) {
      return;
    }
    const dialogRef = this.dialog.open(ResetPasswordComponent, {
      width: '450px',
      data: {id: id, paswordReset: false, username: username, empNo: empNo}
    });
    this.dialogSub = dialogRef.afterClosed().subscribe(() => {

    })
  }
}
