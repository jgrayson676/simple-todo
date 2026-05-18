// const task = {
//     id: "",
//     name: "",
//     description: "140 characters",
//     state: "incomplete/complete",
//     dependencies: []
// }
export type TaskId = number

export interface Task {
    id: TaskId,
    name: string,
    description: string,
    state: "incomplete" | "complete",
    dependencies: Task[]
}

export function validate(task: Task) {
    if (!task)
        return 'no task provided';
    if (!task.name)
        return 'a task name is required';
    if (task.description?.length > 140) {
        return `description must be 140 characters or less. limit exceeded by ${task.description.length - 140} characters`;
    }
}
