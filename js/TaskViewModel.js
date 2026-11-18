// TaskViewModel.js - O cérebro do Front-end
class TaskViewModel {
    constructor() {
        this.tasks = []; // O "Estado" da aplicação (Model no lado do cliente)
        this.init();
    }

    async init() {
        // Mapeia elementos da View
        this.listElement = document.getElementById('taskList');
        this.inputElement = document.getElementById('taskTitle');
        this.addBtn = document.getElementById('addBtn');

        // Eventos da View que disparam ações na ViewModel
        this.addBtn.onclick = () => this.addTask();
        this.inputElement.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        // Busca os dados iniciais
        await this.fetchTasks();
    }

    // Busca dados da API PHP
    async fetchTasks() {
        try {
            const response = await fetch('api.php?action=list');
            this.tasks = await response.json();
            this.render(); // Atualiza a View (Data Binding)
        } catch (error) {
            console.error('Erro ao buscar tarefas:', error);
        }
    }

    async addTask() {
        const title = this.inputElement.value.trim();
        if (!title) return alert("Digite algo!");

        try {
            await fetch('api.php?action=create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: title, description: '', due_date: '' })
            });

            this.inputElement.value = '';
            await this.fetchTasks();
        } catch (error) {
            console.error('Erro ao adicionar tarefa:', error);
        }
    }

    async completeTask(id) {
        try {
            await fetch(`api.php?action=complete&id=${id}`);
            await this.fetchTasks();
        } catch (error) {
            console.error('Erro ao concluir tarefa:', error);
        }
    }

    async deleteTask(id) {
        try {
            await fetch(`api.php?action=delete&id=${id}`);
            await this.fetchTasks();
        } catch (error) {
            console.error('Erro ao excluir tarefa:', error);
        }
    }

    // O "Binder": Sincroniza o array de tarefas com o HTML
    render() {
        this.listElement.innerHTML = '';
        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = Number(task.done) ? 'done' : '';
            li.innerHTML = `
                <span onclick="vm.completeTask(${task.id})" title="Clique para concluir/alternar">${task.title}</span>
                <button onclick="vm.deleteTask(${task.id})" title="Excluir">❌</button>
            `;
            this.listElement.appendChild(li);
        });
    }
}

// Instancia a ViewModel
const vm = new TaskViewModel();
