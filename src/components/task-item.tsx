"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Calendar } from "lucide-react";
import type { Task } from "@/app/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

type TaskItemProps = {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
};

export function TaskItem({
  task,
  onToggleComplete,
  onDeleteTask,
}: TaskItemProps) {
  const priorityBadgeVariant = {
    Low: "outline",
    Medium: "secondary",
    High: "destructive",
  } as const;

  const timeAgo = formatDistanceToNow(new Date(task.createdAt), { addSuffix: true });

  return (
    <Card
      className={cn(
        "transition-all duration-300 ease-in-out",
        task.completed
          ? "bg-card/50"
          : "bg-card shadow-sm hover:shadow-md"
      )}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          className="mt-1"
          aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <div className="flex-grow grid gap-1.5">
          <label
            htmlFor={`task-${task.id}`}
            className={cn(
              "font-medium cursor-pointer transition-colors",
              task.completed && "line-through text-muted-foreground"
            )}
          >
            {task.title}
          </label>
          {task.description && (
            <p
              className={cn(
                "text-sm text-muted-foreground",
                task.completed && "line-through"
              )}
            >
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
             <Badge variant={priorityBadgeVariant[task.priority]}>{task.priority}</Badge>
             <div className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                <span>{timeAgo}</span>
             </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDeleteTask(task.id)}
          className="shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          aria-label={`Delete task "${task.title}"`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
