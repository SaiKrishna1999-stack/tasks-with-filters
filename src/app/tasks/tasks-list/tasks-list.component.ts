import { Component, computed, inject, signal } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
import { TaskService } from '../task.service';
import { TaskServiceToken } from '../../../main'; 
import { taskStatusOptionsProvider, TASK_STATUS_OPTIONS_TOKEN } from '../task.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
  providers: [taskStatusOptionsProvider]
})
export class TasksListComponent {
  private taskService = inject(TaskServiceToken);
  selectedFilter = signal<string>('all');
  taskStatusOptions = inject(TASK_STATUS_OPTIONS_TOKEN);
  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.taskService.alltasks().filter((task) => task.status === 'OPEN');
      case 'in-progress':
        return this.taskService.alltasks().filter((task) => task.status === 'IN_PROGRESS');
      case 'done':
        return this.taskService.alltasks().filter((task) => task.status === 'DONE');
      default:
        return this.taskService.alltasks();
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
