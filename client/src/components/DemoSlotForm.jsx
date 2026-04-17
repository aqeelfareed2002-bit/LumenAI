import { useState } from "react";

export default function ProjectForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: null,
    preview: "",
    url: "",
  });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        image: file,
        preview: URL.createObjectURL(file),
      });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.image || !form.url) {
      return alert("Fill all fields!");
    }

    onSubmit(form);

    setForm({
      name: "",
      description: "",
      image: null,
      preview: "",
      url: "",
    });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">

      <input
        type="text"
        placeholder="Project Name"
        value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})}
        className={input}
      />

      {/* FILE UPLOAD */}
      <input type="file" accept="image/*" onChange={handleImage} className={input} />

      {/* PREVIEW */}
      {form.preview && (
        <img src={form.preview} className="h-40 object-cover rounded-lg border border-cyan-400"/>
      )}

      <input
        type="text"
        placeholder="Project URL"
        value={form.url}
        onChange={(e)=>setForm({...form,url:e.target.value})}
        className={input}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e)=>setForm({...form,description:e.target.value})}
        className={input}
      />

      <button className={btn}>Add Project 🚀</button>
    </form>
  );
}

const input = "bg-black p-3 rounded-lg border border-cyan-400 text-white";
const btn = "bg-cyan-400 text-black py-3 rounded-lg font-bold";