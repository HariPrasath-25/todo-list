import React from "react";
import Todo from "../models/todo"
import classes from './TodoItem.module.css';

const TodoItem: React.FC<{ text: string; onRemoveTodo: () => void }> = ({ text, onRemoveTodo }) => {
    return (
        <li className={classes.item} onClick={onRemoveTodo}>{text}</li>
    )
}

export default TodoItem;