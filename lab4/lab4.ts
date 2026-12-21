(() => {
    type FilterType = "all" | "active" | "completed";

    interface Todo {
        id: string;
        text: string;
        completed: boolean;
    }

    interface AppState {
        todos: Todo[];
        filter: FilterType;
        editingId: string | null;
    }

    const STORAGE_KEY = "lab4_todos";

    const DEFAULT_TODOS: Todo[] = [
        { id: "seed-1", text: "See Lecture", completed: false },
        { id: "seed-2", text: "Solve assignment", completed: false }
    ];

    function getRequiredElement<T extends HTMLElement>(selector: string): T {
        const element = document.querySelector<T>(selector);
        if (!element) {
            throw new Error(`Required element not found: ${selector}`);
        }
        return element;
    }

    function isFilterType(value: string | undefined): value is FilterType {
        return value === "all" || value === "active" || value === "completed";
    }

    function isTodoArray(value: unknown): value is Todo[] {
        if (!Array.isArray(value)) {
            return false;
        }
        return value.every((item: unknown): item is Todo => {
            if (typeof item !== "object" || item === null) {
                return false;
            }
            const candidate = item as Record<string, unknown>;
            return (
                typeof candidate.id === "string" &&
                typeof candidate.text === "string" &&
                typeof candidate.completed === "boolean"
            );
        });
    }

    function createId(): string {
        return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
    }

    function loadTodos(): Todo[] {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw === null) {
                return DEFAULT_TODOS.map((todo) => ({ ...todo }));
            }
            const parsed: unknown = JSON.parse(raw);
            if (isTodoArray(parsed)) {
                return parsed;
            }
        } catch {
            // Fall back to default todos if storage is unavailable or corrupted.
        }
        return DEFAULT_TODOS.map((todo) => ({ ...todo }));
    }

    function saveTodos(todos: Todo[]): void {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch {
            // Ignore storage write errors (e.g. restricted browsing contexts).
        }
    }

    function createTrashIcon(): SVGSVGElement {
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.8");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.setAttribute("aria-hidden", "true");

        const lid = document.createElementNS(svgNS, "path");
        lid.setAttribute("d", "M3 6h18");

        const handle = document.createElementNS(svgNS, "path");
        handle.setAttribute("d", "M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2");

        const body = document.createElementNS(svgNS, "path");
        body.setAttribute("d", "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6");

        const line1 = document.createElementNS(svgNS, "path");
        line1.setAttribute("d", "M10 11v6");

        const line2 = document.createElementNS(svgNS, "path");
        line2.setAttribute("d", "M14 11v6");

        svg.append(lid, handle, body, line1, line2);
        return svg;
    }

    const form = getRequiredElement<HTMLFormElement>("#todo-form");
    const input = getRequiredElement<HTMLInputElement>("#todo-input");
    const list = getRequiredElement<HTMLUListElement>("#todo-list");
    const itemsLeft = getRequiredElement<HTMLSpanElement>("#items-left");
    const clearCompletedBtn = getRequiredElement<HTMLButtonElement>("#clear-completed");
    const clearAllBtn = getRequiredElement<HTMLButtonElement>("#clear-all");
    const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".filter-btn"));

    const state: AppState = {
        todos: loadTodos(),
        filter: "all",
        editingId: null
    };

    function getFilteredTodos(): Todo[] {
        if (state.filter === "active") {
            return state.todos.filter((todo) => !todo.completed);
        }
        if (state.filter === "completed") {
            return state.todos.filter((todo) => todo.completed);
        }
        return state.todos;
    }

    function addTodo(rawText: string): void {
        const text = rawText.trim();
        if (!text) {
            return;
        }
        state.todos.push({
            id: createId(),
            text,
            completed: false
        });
        saveTodos(state.todos);
        render();
    }

    function toggleTodo(id: string): void {
        state.todos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveTodos(state.todos);
        render();
    }

    function deleteTodo(id: string): void {
        state.todos = state.todos.filter((todo) => todo.id !== id);
        if (state.editingId === id) {
            state.editingId = null;
        }
        saveTodos(state.todos);
        render();
    }

    function startEditing(id: string): void {
        state.editingId = id;
        render();
    }

    function finishEditing(id: string, nextText: string): void {
        const trimmed = nextText.trim();
        if (trimmed) {
            state.todos = state.todos.map((todo) =>
                todo.id === id ? { ...todo, text: trimmed } : todo
            );
            saveTodos(state.todos);
        }
        state.editingId = null;
        render();
    }

    function cancelEditing(): void {
        state.editingId = null;
        render();
    }

    function setFilter(nextFilter: FilterType): void {
        if (state.filter === nextFilter) {
            return;
        }
        state.filter = nextFilter;
        state.editingId = null;
        render();
    }

    function clearCompleted(): void {
        state.todos = state.todos.filter((todo) => !todo.completed);
        if (state.editingId && !state.todos.some((todo) => todo.id === state.editingId)) {
            state.editingId = null;
        }
        saveTodos(state.todos);
        render();
    }

    function clearAll(): void {
        state.todos = [];
        state.editingId = null;
        saveTodos(state.todos);
        render();
    }

    function renderTodoItem(todo: Todo): HTMLLIElement {
        const item = document.createElement("li");
        item.className = "todo-item";
        if (todo.completed) {
            item.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", `Mark "${todo.text}" as ${todo.completed ? "active" : "completed"}`);
        checkbox.addEventListener("change", () => {
            toggleTodo(todo.id);
        });
        item.appendChild(checkbox);

        if (state.editingId === todo.id) {
            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.className = "todo-edit-input";
            editInput.value = todo.text;
            editInput.setAttribute("aria-label", "Edit todo");

            let finished = false;

            const commit = (): void => {
                if (finished) {
                    return;
                }
                finished = true;
                finishEditing(todo.id, editInput.value);
            };

            const cancel = (): void => {
                if (finished) {
                    return;
                }
                finished = true;
                cancelEditing();
            };

            editInput.addEventListener("keydown", (event: KeyboardEvent) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    commit();
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    cancel();
                }
            });

            editInput.addEventListener("blur", commit);
            item.appendChild(editInput);

            queueMicrotask(() => {
                editInput.focus();
                editInput.select();
            });
        } else {
            const textSpan = document.createElement("span");
            textSpan.className = "todo-text";
            textSpan.textContent = todo.text;
            textSpan.title = "Double-click to edit";
            textSpan.addEventListener("dblclick", () => {
                startEditing(todo.id);
            });
            item.appendChild(textSpan);
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";
        deleteBtn.setAttribute("aria-label", `Delete "${todo.text}"`);
        deleteBtn.appendChild(createTrashIcon());
        deleteBtn.addEventListener("click", () => {
            deleteTodo(todo.id);
        });

        item.appendChild(deleteBtn);
        return item;
    }

    function render(): void {
        list.replaceChildren();

        const visibleTodos = getFilteredTodos();
        if (visibleTodos.length === 0) {
            const empty = document.createElement("li");
            empty.className = "empty-state";
            if (state.todos.length === 0) {
                empty.textContent = "No todos yet. Add one above!";
            } else if (state.filter === "active") {
                empty.textContent = "No active todos.";
            } else {
                empty.textContent = "No completed todos.";
            }
            list.appendChild(empty);
        } else {
            const fragment = document.createDocumentFragment();
            visibleTodos.forEach((todo) => {
                fragment.appendChild(renderTodoItem(todo));
            });
            list.appendChild(fragment);
        }

        const activeCount = state.todos.filter((todo) => !todo.completed).length;
        const completedCount = state.todos.length - activeCount;
        itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? "item" : "items"} left`;

        clearCompletedBtn.disabled = completedCount === 0;
        clearAllBtn.disabled = state.todos.length === 0;

        filterButtons.forEach((button) => {
            const isActive = button.dataset.filter === state.filter;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    form.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();
        addTodo(input.value);
        input.value = "";
        input.focus();
    });

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;
            if (isFilterType(filter)) {
                setFilter(filter);
            }
        });
    });

    clearCompletedBtn.addEventListener("click", clearCompleted);
    clearAllBtn.addEventListener("click", clearAll);

    render();
})();
