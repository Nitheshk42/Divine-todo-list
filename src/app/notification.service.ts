import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { TodoService } from './todo.service';
import { Todo } from './todo';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private todoService: TodoService) {}

  async checkAlerts() {
    const todos = await firstValueFrom(this.todoService.getTodos());
    const now = new Date();
    todos.forEach(todo => {
      if (!todo.completed) {
        const [hours, minutes] = todo.targetTime.split(':');
        const target = new Date(now);
        target.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        if (target < now) target.setDate(target.getDate() + 1); // Tomorrow if past
        const alertTime = new Date(target.getTime() - 30 * 60 * 1000);

        if (now >= alertTime && now < target) {
          this.showNotification(todo.title);
        }
      }
    });
  }

  private showNotification(title: string) {
    if ('Notification' in window && (Notification as any).permission === 'granted') {
      new Notification('Daily Routine Alert', { body: `Time for ${title}!` });
    }
  }
}
