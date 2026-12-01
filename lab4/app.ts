type Filter = "all" | "active" | "completed";

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

const STORAGE_KEY = "todos";

class TodoApp {
    private todos: Todo[] = [];
    private filter: Filter = "all";
    private nextId: number = 1;

    private input = document.getElementById("todo-input") as HTMLInputElement;
    private addButton = document.getElementById("add-btn") as HTMLButtonElement;
    private list = document.getElementById("todo-list") as HTMLUListElement;
    private countLabel = document.getElementById("count") as HTMLSpanElement;
    private filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter");
    private clearCompletedButton = document.getElementById("clear-completed") as HTMLButtonElement;
    private clearAllButton = document.getElementById("clear-all") as HTMLButtonElement;

    constructor() {
        this.load();
        this.bindEvents();
        this.render();
    }

    get itemsLeft(): number {
        return this.todos.filter((todo) => !todo.completed).length;
    }

    get visibleTodos(): Todo[] {
        if (this.filter === "active") {
            return this.todos.filter((todo) => !todo.completed);
        }
        if (this.filter === "completed") {
            return this.todos.filter((todo) => todo.completed);
        }
        return this.todos;
    }

    private bindEvents(): void {
        this.addButton.addEventListener("click", () => this.add());

        this.input.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                this.add();
            }
        });

        this.filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                this.filter = button.dataset.filter as Filter;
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

    private add(): void {
        const text = this.input.value.trim();
        if (text === "") {
            return;
        }

        this.todos = [...this.todos, { id: this.nextId++, text, completed: false }];
        this.input.value = "";
        this.saveAndRender();
    }

    private toggle(id: number): void {
        this.todos = this.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveAndRender();
    }

    private remove(id: number): void {
        this.todos = this.todos.filter((todo) => todo.id !== id);
        this.saveAndRender();
    }

    private edit(id: number, newText: string): void {
        const text = newText.trim();
        if (text === "") {
            this.remove(id);
            return;
        }

        this.todos = this.todos.map((todo) => (todo.id === id ? { ...todo, text } : todo));
        this.saveAndRender();
    }

    private startEditing(item: HTMLLIElement, label: HTMLSpanElement, todo: Todo): void {
        const editor = document.createElement("input");
        editor.type = "text";
        editor.className = "edit-input";
        editor.value = todo.text;

        let finished = false;
        const finish = (save: boolean) => {
            if (finished) {
                return;
            }
            finished = true;
            if (save) {
                this.edit(todo.id, editor.value);
            } else {
                this.render();
            }
        };

        editor.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                finish(true);
            } else if (e.key === "Escape") {
                finish(false);
            }
        });
        editor.addEventListener("blur", () => finish(true));

        item.replaceChild(editor, label);
        editor.focus();
        editor.select();
    }

    private createItem(todo: Todo): HTMLLIElement {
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

    private render(): void {
        this.list.innerHTML = "";

        const todos = this.visibleTodos;
        if (todos.length === 0) {
            const empty = document.createElement("li");
            empty.className = "empty";
            empty.textContent = this.filter === "all" ? "Nothing to do yet." : `No ${this.filter} todos.`;
            this.list.appendChild(empty);
        } else {
            todos.forEach((todo) => this.list.appendChild(this.createItem(todo)));
        }

        const left = this.itemsLeft;
        this.countLabel.textContent = `${left} ${left === 1 ? "item" : "items"} left`;

        this.filterButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.filter === this.filter);
        });
    }

    private save(): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos));
    }

    private load(): void {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            this.todos = JSON.parse(saved) as Todo[];
            this.nextId = Math.max(0, ...this.todos.map((todo) => todo.id)) + 1;
        }
    }

    private saveAndRender(): void {
        this.save();
        this.render();
    }
}

new TodoApp();
