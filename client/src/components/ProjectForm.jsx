import { useState, useRef } from "react";
import { toast } from "react-toastify";
import CircularProgress from '@mui/material/CircularProgress';
import axios from "axios";

export default function ProjectForm({ onSubmit }) {
  const fileRef = useRef();

  const [form, setForm] = useState({
    name: "",
    description: "",
    preview: "",
    url: ""
  });

  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({
        ...form,
        preview: URL.createObjectURL(file)
      });
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.description || !form.preview || !form.url) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", fileRef.current.files[0]);
      formData.append("projectName", form.name);
      formData.append("projectUrl", form.url);
      formData.append("description", form.description);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/projects/create`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      onSubmit();

      toast.success("Project added successfully!");
      setForm({ name: "", description: "", url: "", preview: "" });

    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to add project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={submit} className="flex flex-col gap-4">

        {/* IMAGE UPLOAD */}
        <div
          onClick={() => fileRef.current.click()}
          className="w-24 h-24 mx-auto rounded-full border-2 border-cyan-400 
          flex items-center justify-center cursor-pointer 
          overflow-hidden hover:scale-105 transition shadow-[0_0_15px_cyan]"
        >
          {form.preview ? (
            <img src={form.preview} className="w-full h-full object-cover" />
          ) : (
            <span className="text-cyan-400 text-sm">Upload Image</span>
          )}
        </div>

        <input
          type="file"
          ref={fileRef}
          onChange={handleImage}
          className="hidden"
        />

        <input
          type="text"
          placeholder="Project Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={input}
        />

        <input
          type="text"
          placeholder="Project URL"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          className={input}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={input}
        />

        <button
          type="submit"
          className={btn}
          disabled={loading}
        >
          {loading ? (
            <CircularProgress size={24} className="mx-auto text-white" />
          ) : (
            "Add Project"
          )}
        </button>
      </form>
    </>
  );
}

const input = "bg-black p-3 rounded-lg border border-cyan-400 text-white";
const btn = "bg-cyan-400 text-white py-3 rounded-lg font-bold flex justify-center items-center";