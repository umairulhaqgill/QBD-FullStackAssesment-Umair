import type { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export default function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create your first task!</p>
      </div>
    );
  }

  const getStatusBadgeClass = (status: string) => {
    const classes: Record<string, string> = {
      'pending': 'badge-warning',
      'in-progress': 'badge-info',
      'completed': 'badge-success'
    };
    return classes[status] || 'badge-default';
  };

  const getPriorityBadgeClass = (priority: string) => {
    const classes: Record<string, string> = {
      'low': 'badge-success',
      'medium': 'badge-warning',
      'high': 'badge-danger'
    };
    return classes[priority] || 'badge-default';
  };

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task.id} className="task-card">
          <div className="task-header">
            <h3>{task.title}</h3>
            <div className="task-badges">
              <span className={`badge ${getStatusBadgeClass(task.status)}`}>
                {task.status}
              </span>
              <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                {task.priority}
              </span>
            </div>
          </div>

          <p className="task-description">{task.description}</p>

          <div className="task-meta">
            <div className="task-info">
              {task.assignedUser && (
                <div className="task-assigned">
                  <strong>Assigned to:</strong> {task.assignedUser.name}
                </div>
              )}
              {task.dueDate && (
                <div className="task-due-date">
                  <strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}
                </div>
              )}
              <div className="task-created">
                <strong>Created by:</strong> {task.creator.name}
              </div>
            </div>

            <div className="task-actions">
              <button 
                onClick={() => onEdit(task)} 
                className="btn btn-sm btn-secondary"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(task.id)} 
                className="btn btn-sm btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}