// src/App.js
import React, { useState } from "react";
import "./App.css"; // Vamos usar um pouco de estilo

function App() {
  // --- ESTADO DA APLICAÇÃO (A "MEMÓRIA" DO NOSSO APP) ---

  // 1. A lista de tarefas que vamos guardar
  const [tasks, setTasks] = useState([
    { id: 1, text: "Aprender React", completed: true },
    { id: 2, text: "Fazer o projeto", completed: false },
  ]);

  // 2. O texto que o usuário está digitando no campo
  const [inputText, setInputText] = useState("");

  // 3. O filtro que está ativo no momento ('TODAS', 'PENDENTES', 'CONCLUIDAS')
  const [filter, setFilter] = useState("TODAS");

  // --- FUNÇÕES (O "CÉREBRO" DO NOSSO APP) ---

  // Função para adicionar uma nova tarefa
  const handleAddTask = (e) => {
    e.preventDefault(); // Impede que a página recarregue
    if (inputText.trim() === "") return; // Não adiciona se estiver vazio

    const newTask = {
      id: Date.now(), // ID único baseado na data atual
      text: inputText,
      completed: false,
    };

    // Atualiza a lista de tarefas, adicionando a nova
    setTasks([...tasks, newTask]);
    setInputText(""); // Limpa o campo de texto
  };

  // Função para marcar/desmarcar uma tarefa como concluída
  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // --- LÓGICA DE FILTRAGEM ---

  const filteredTasks = tasks.filter((task) => {
    if (filter === "CONCLUIDAS") {
      return task.completed;
    }
    if (filter === "PENDENTES") {
      return !task.completed;
    }
    return true; // Se o filtro for 'TODAS'
  });

  // --- PARTE VISUAL (O QUE APARECE NA TELA) ---

  return (
    <div className="app-container">
      <h1>Gerenciador de Tarefas</h1>

      {/* Formulário para adicionar tarefas */}
      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Adicionar nova tarefa..."
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Botões de filtro */}
      <div className="filters">
        <button onClick={() => setFilter("TODAS")}>Todas</button>
        <button onClick={() => setFilter("PENDENTES")}>Pendentes</button>
        <button onClick={() => setFilter("CONCLUIDAS")}>Concluídas</button>
      </div>

      {/* Lista de tarefas */}
      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggleTask(task.id)}
            />
            <span>{task.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
