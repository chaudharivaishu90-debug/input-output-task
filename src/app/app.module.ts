import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashboardComponent } from './components/todo/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './components/todo/todo-form/todo-form.component';
import { TodoListComponent } from './components/todo/todo-list/todo-list.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { StudentDashboardComponent } from './components/student/student-dashboard/student-dashboard.component';
import { StudentFormComponent } from './components/student/student-form/student-form.component';
import { StudentListComponent } from './components/student/student-list/student-list.component';
import { BlogDashboardComponent } from './components/blog/blog-dashboard/blog-dashboard.component';
import { BlogCardComponent } from './components/blog/blog-card/blog-card.component';
import { BlogFormComponent } from './components/blog/blog-form/blog-form.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    StudentDashboardComponent,
    StudentFormComponent,
    StudentListComponent,
    BlogDashboardComponent,
    BlogCardComponent,
    BlogFormComponent,
    ConfirmDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
