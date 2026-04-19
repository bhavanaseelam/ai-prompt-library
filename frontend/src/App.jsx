import { useEffect, useState } from "react";

function App() {
  const [prompts, setPrompts] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [complexity, setComplexity] = useState("");

  // 🔹 Fetch all prompts
  const fetchPrompts = async () => {
    const res = await fetch("http://127.0.0.1:8000/prompts/");
    const data = await res.json();
    setPrompts(data);
  };

  // 🔹 Fetch single prompt
  const fetchPromptDetail = async (id) => {
    const res = await fetch(`http://127.0.0.1:8000/prompts/${id}/`);
    const data = await res.json();
    setSelectedPrompt(data);
  };

  // 🔹 Create prompt
  const createPrompt = async () => {
    await fetch("http://127.0.0.1:8000/prompts/create/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content, complexity }),
    });

    setTitle("");
    setContent("");
    setComplexity("");

    fetchPrompts();
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Prompt Library</h1>

      {/* 🔹 Add Prompt */}
      <h2>Add Prompt</h2>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br /><br />
      <input
        placeholder="Complexity"
        value={complexity}
        onChange={(e) => setComplexity(e.target.value)}
      />
      <br /><br />
      <button onClick={createPrompt}>Add</button>

      <hr />

      {/* 🔹 Prompt List */}
      <h2>All Prompts</h2>
      {prompts.map((p) => (
        <div key={p.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <h3>{p.title}</h3>
          <button onClick={() => fetchPromptDetail(p.id)}>
            View Details
          </button>
        </div>
      ))}

      <hr />

      {/* 🔹 Prompt Detail */}
      {selectedPrompt && (
        <div>
          <h2>Prompt Details</h2>
          <p><b>Title:</b> {selectedPrompt.title}</p>
          <p><b>Content:</b> {selectedPrompt.content}</p>
          <p><b>Complexity:</b> {selectedPrompt.complexity}</p>
          <p><b>Views:</b> {selectedPrompt.view_count}</p>
        </div>
      )}
    </div>
  );
}

export default App;