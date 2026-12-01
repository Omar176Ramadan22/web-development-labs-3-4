"use strict";
const STORAGE_KEY = "todos";
class TodoApp {
    constructor() {
        this.todos = [];
        this.filter = "all";
        this.nextId = 1;
        this.input = document.getElementById("todo-input");
        this.addButton = document.getElementById("add-btn");
        this.list = document.getElementById("todo-list");
        this.countLabel = document.getElementById("count");
        this.filterButtons = document.querySelectorAll(".filter");
        this.clearCompletedButton = document.getElementById("clear-completed");
        this.clearAllButton = document.getElementById("clear-all");
        this.load();
        this.bindEvents();
        this.render();
    }
    get itemsLeft() {
        return this.todos.filter((todo) => !todo.completed).length;
    }
    get visibleTodos() {
        if (this.filter === "active") {
            return this.todos.filter((todo) => !todo.completed);
        }
        if (this.filter === "completed") {
            return this.todos.filter((todo) => todo.completed);
        }
        return this.todos;
    }
    bindEvents() {
        this.addButton.addEventListener("click", () => this.add());
        this.input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                this.add();
            }
        });
        this.filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                this.filter = button.dataset.filter;
                this.render();
            });
        });
        this.clearCompletedButton.addEventListener("click", () => {
            this.todos = this.todos.filter((todo) => !todo.completed);
            this.saveAndRender();
        });
        this.clearAllButton.addEventListener("click", () => {
            this.todos = [];
            this.saveAndRender();
        });
    }
    add() {
        const text = this.input.value.trim();
        if (text === "") {
            return;
        }
        this.todos = [...this.todos, { id: this.nextId++, text, completed: false }];
        this.input.value = "";
        this.saveAndRender();
    }
    toggle(id) {
        this.todos = this.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
        this.saveAndRender();
    }
    remove(id) {
        this.todos = this.todos.filter((todo) => todo.id !== id);
        this.saveAndRender();
    }
    edit(id, newText) {
        const text = newText.trim();
        if (text === "") {
            this.remove(id);
            return;
        }
        this.todos = this.todos.map((todo) => (todo.id === id ? { ...todo, text } : todo));
        this.saveAndRender();
    }
    startEditing(item, label, todo) {
        const editor = document.createElement("input");
        editor.type = "text";
        editor.className = "edit-input";
        editor.value = todo.text;
        let finished = false;
        const finish = (save) => {
            if (finished) {
                return;
            }
            finished = true;
            if (save) {
                this.edit(todo.id, editor.value);
            }
            else {
                this.render();
            }
        };
        editor.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                finish(true);
            }
            else if (e.key === "Escape") {
                finish(false);
            }
        });
        editor.addEventListener("blur", () => finish(true));
        item.replaceChild(editor, label);
        editor.focus();
        editor.select();
    }
    createItem(todo) {
        const { id, text, completed } = todo;
        const item = document.createElement("li");
        item.className = completed ? "todo completed" : "todo";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed;
        checkbox.addEventListener("change", () => this.toggle(id));
        const label = document.createElement("span");
        label.className = "todo-text";
        label.textContent = text;
        label.addEventListener("dblclick", () => this.startEditing(item, label, todo));
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.title = "Delete";
        deleteButton.textContent = "🗑";
        deleteButton.addEventListener("click", () => this.remove(id));
        item.append(checkbox, label, deleteButton);
        return item;
    }
    render() {
        this.list.innerHTML = "";
        const todos = this.visibleTodos;
        if (todos.length === 0) {
            const empty = document.createElement("li");
            empty.className = "empty";
            empty.textContent = this.filter === "all" ? "Nothing to do yet." : `No ${this.filter} todos.`;
            this.list.appendChild(empty);
        }
        else {
            todos.forEach((todo) => this.list.appendChild(this.createItem(todo)));
        }
        const left = this.itemsLeft;
        this.countLabel.textContent = `${left} ${left === 1 ? "item" : "items"} left`;
        this.filterButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.filter === this.filter);
        });
    }
    save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos));
    }
    load() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            this.todos = JSON.parse(saved);
            this.nextId = Math.max(0, ...this.todos.map((todo) => todo.id)) + 1;
        }
    }
    saveAndRender() {
        this.save();
        this.render();
    }
}
new TodoApp();
