import express from 'express';
import { port } from "./config.js"
import { getDetailedTask, getTasks, createTask, updateTask } from "./src/db/tasks.js";
import { validate } from "./src/temp.js";
import cors from 'cors';

const app = express()

app.use(express.json())
app.use(cors())

app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    res.send(getDetailedTask(id));
});

app.put('/tasks/:id', (req, res) => {
    const error = validate(req.body);
    if (error) return res.send(error);
    const id = parseInt(req.params.id);
    res.send(updateTask({ id, name: req.body.name, description: req.body.description, state: req.body.state }));
});

app.post('/tasks/', (req, res) => {
    const error = validate(req.body);
    if (error) return res.send(error);
    res.send(createTask(req.body));
});

app.get('/tasks/', (req, res) => {
    res.send(getTasks());
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});