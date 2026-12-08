import { useState } from "react";

interface Props {
  addTask: (text: string, category: string, dueDate: string) => void;
}

function TaskInput({ addTask }: Props) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit() {
    if (!text.trim()) return;

    addTask(text, category, dueDate);
    setText("");
    setDueDate("");
  }

  function InputTaskOnchange(event: React.ChangeEvent<HTMLInputElement>){
    const value = event.target.value;
    setText(value)
  }

  function CategoryOnchange(event: React.ChangeEvent<HTMLSelectElement>){
    const value = event.target.value;
    setCategory(value)
  }

  function DateOnchange(event: React.ChangeEvent<HTMLInputElement>){
    const value = event.target.value;
    setCategory(value)
  }
  

  return (
    <div className="mb-4">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          className="w-full sm:flex-1 border rounded-lg p-2"
          placeholder="Add new task..."
          value={text}
          onChange={(event) => InputTaskOnchange(event)}
        />

        <select
          className="w-full sm:w-auto border rounded-lg p-2"
          value={category}
          onChange={ (event) => CategoryOnchange(event) }
        >
          <option>Work</option>
          <option>Personal</option>
          <option>Study</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          className="w-full sm:w-auto border rounded-lg p-2"
          value={dueDate}
          onChange={(event) => DateOnchange(event)}
        />

        <button
          onClick={handleSubmit}
          className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TaskInput;
