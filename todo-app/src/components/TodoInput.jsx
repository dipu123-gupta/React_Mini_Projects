function TodoInput({ newTodo, setNewTodo, addTodo }) {
  return (
    <div className="todo-input">
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Naya todo add karo"
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
      />
      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default TodoInput;