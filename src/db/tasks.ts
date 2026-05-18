import { dbName } from "../../config.js";
import Database from "better-sqlite3";
import { Task, TaskId } from "../temp";

const db = new Database(dbName);

export function getTasks(): Task[] {
    return db.prepare<[], Task>('SELECT * FROM tasks').all();
}

export function getTask(id: TaskId): Task | undefined {
    return db.prepare<number, Task>('SELECT * FROM tasks WHERE id = ?').get(id);
}

export function getDetailedTask(id: TaskId): Task | undefined {
    interface JoinedTask extends Task { dependency?: TaskId }
    const statement = 'SELECT t.id, t.name, t.description, t.state, tm.dependency FROM tasks t LEFT JOIN main.task_mappings tm ON t.id = tm.dependent WHERE t.id = ?';
    const res = db.prepare<number, JoinedTask>(statement).all(id);
    if (res.length === 0)
        return undefined;
    const task = res[0];
    task.dependencies = [];
    res.forEach((input) => {
        if (input.dependency) {
            const dep = getDetailedTask(input.dependency);
            if (dep)
                task.dependencies.push(dep);
        }
    });
    delete task.dependency;
    return task;
}

export function createTask({ name, description, state = 'incomplete' }: { name: string, description: string, state: string}) {
    try {
        const res = db.prepare('INSERT INTO tasks (name, description, state) VALUES (@name, @description, @state)')
            .run({ name, description, state });
        return res.lastInsertRowid;
    }
    catch (e) {
        return 'unknown error occurred';
    }
}

export function updateTask({ id, name, description, state }: { id: TaskId, name: string, description: string, state: string}) {
    try {
        const res = db.prepare('UPDATE tasks SET (name, description, state) = (@name, @description, @state) WHERE id = @id')
            .run({ id, name, description, state });
        return res.changes === 1 ? id : 'something bad happened';
    }
    catch (e) {
        return 'unknown error occurred';
    }
}