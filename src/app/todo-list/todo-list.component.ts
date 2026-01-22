import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TodoService } from '../todo.service';
import { Todo } from '../todo';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, MatListModule, MatCheckboxModule, MatCardModule, MatButtonModule],
  template: `
    <div class="hanuman-container">
      <mat-card>
        <button mat-raised-button color="accent" (click)="playOm()">
          🔊 Play Divine Om Chant
        </button>
        <mat-card-header>
          <mat-card-title>Nithesh Daily Routine Todos</mat-card-title>
        </mat-card-header>
        <mat-list>
          <mat-list-item *ngFor="let todo of todos">
            <mat-checkbox
              [checked]="todo.completed"
              (change)="toggleTodo(todo.id!, $event.checked)"
              color="warn">
              {{todo.title}}
              <span class="time">{{todo.targetTime}}</span>
            </mat-checkbox>
          </mat-list-item>
        </mat-list>
      </mat-card>
    </div>
  `,
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  todoService = inject(TodoService);
  audio!: HTMLAudioElement;

  ngOnInit() {
    this.audio = new Audio('/assets/audio/OM-Chanting.mp3');
    this.audio.loop = true;
    this.audio.volume = 0.3;
    this.loadTodos();
  }

  playOm() {
    this.audio.play();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe(todos => this.todos = todos);
  }

  toggleTodo(id: number, completed: boolean) {
    this.todoService.toggleCompleted(id, completed).subscribe(() => this.loadTodos());
  }
}
