import React, {useState} from 'react';

const data = [
    {
        id: 1,
        text: "Doctor Appointment ",
        completed: true,
    },
    {
        id: 2,
        text: "Meeting at School",
        completed: false,
    },
    {
        id: 3,
        text: "Soccer game",
        completed: false,
    },
];
const Todo = () => {
    const [todo, setTodo] = useState(data);

    const todoList = todo.map(todoItem => {
        return (
            <li className="todo-item" key={todoItem.id}>
                <p>{todoItem.text}</p>
                <span>{todoItem.completed ? 'Yes' : 'No'}</span>
            </li>
        )
    })

    const addItem = () => {
        const data = {
            id: todo.length + 1,
            text: 'New Item',
            completed: false,
        }

        setTodo({...todo, data});
    }
    return (
        <section>
            <div className="todo">
                <ul className="todo-list">
                    {todoList}
                </ul>

            </div>
        </section>
    );

}
export default Todo;
