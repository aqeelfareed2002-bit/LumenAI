import { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import ProjectForm from "../components/ProjectForm";
import WeeklySchedule from "../components/WeeklySchedule";
import ProjectCard from "../components/ProjectCard";
import DeleteDialog from "../components/DeleteDialog";
import ViewBookingsModal from "../components/ViewBookingModal";
import { FaTrash, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";
import { useRef } from "react";
import { useEffect } from "react";
import { Skeleton } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";




export default function AdminPanel() {
  const editFileRef = useRef();
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [editIndex, setEditIndex] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState({ type: "", id: "" });
  const [viewBookingsOpen, setViewBookingsOpen] = useState(false);

  const fetchProjects = async () => {
    setLoadingProjects(true);
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/projects/all`);
      setProjects(data || []);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || err.message || "Failed to fetch projects");
      setProjects([]);
    } finally {
      setLoadingProjects(false);
    }
  };


  //fetch messages
  const fetchMessages = async () => {
    setLoadingMessages(true);
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/contact/all`);
      setMessages(data || []);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to fetch messages");
      setMessages([]);
    } finally {
      setLoadingMessages(false);
    }
  };


  useEffect(() => {
    fetchProjects();
    fetchMessages();
  }, []);

  const handleProjectSubmit = async () => {
    await fetchProjects();
  };

  const openDeleteDialog = (type, id) => {
    setDeleteTarget({ type, id });
    setDeleteDialogOpen(true);
  };

  // Handle confirm delete
  const handleDeleteConfirm = async () => {
    setDeleteDialogOpen(false);
    const { type, id } = deleteTarget;

    try {
      if (type === "project") {
        const { data } = await axios.delete(`${import.meta.env.VITE_API_URL}/api/projects/${id}`);
        toast.success(data.message || "Project deleted successfully!");
        await fetchProjects();
      } else if (type === "message") {
        const { data } = await axios.delete(`${import.meta.env.VITE_API_URL}/api/contact/${id}`);
        toast.success(data.message || "Message deleted successfully!");
        await fetchMessages();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to delete");
    }
  };

  const handleEditImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditProject({
        ...editProject,
        preview: URL.createObjectURL(file)
      });
    }
  };

  // OPEN EDIT
  const openEdit = (project, index) => {
    setEditProject(project);
    setEditIndex(index);
  };

  // UPDATE PROJECT
  const updateProject = async () => {
    try {
      setUpdating(true);
      const formData = new FormData();
      if (editFileRef.current.files[0]) {
        formData.append("image", editFileRef.current.files[0]);
      }
      formData.append("projectName", editProject.projectName);
      formData.append("projectUrl", editProject.projectUrl);
      formData.append("description", editProject.description);

      const { data } = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/projects/update/${editProject._id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );


      toast.success("Project updated successfully!");
      setEditProject(null);

      await fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Failed to update project");
    }
    finally {
      setUpdating(false);
    }
  };

  // MESSAGE TOGGLE
  const toggleMsg = (index) => {
    setMessages(prev => prev.map((m, i) => i === index ? { ...m, open: !m.open } : m));
  };

  return (
    <div className="bg-black min-h-screen text-white">

      <AdminHeader />

      <div className="max-w-7xl w-full mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-2 
         hover:shadow-[0_10px_40px_rgba(0,255,255,0.7)]">
          <h2 className="text-2xl text-cyan-400 mb-6 font-bold">Add Project</h2>
          <ProjectForm onSubmit={handleProjectSubmit} />
        </div>

        {/* SCHEDULE */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg shadow-blue-500/20 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,150,255,0.7)]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl text-blue-400 font-bold">Weekly Schedule</h2>
            <button
              onClick={() => setViewBookingsOpen(true)}
              className="px-4 py-1 bg-blue-400 text-white rounded hover:bg-teal-400 shadow-md"
            >
              View Bookings
            </button>
          </div>
          <WeeklySchedule />
        </div>

      </div>

      {/* PROJECTS */}
      {projects.length > 0 && (
        <div className="max-w-7xl w-full mx-auto px-4 pb-10">
          <h2 className="text-xl text-purple-400 mb-4">Projects</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingProjects
              ? [...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-800 p-4 rounded-lg">
                  <Skeleton variant="rectangular" height={160} />
                  <Skeleton variant="text" sx={{ mt: 1 }} />
                  <Skeleton variant="text" width="60%" />
                </div>
              ))
              : projects
                .filter(Boolean)
                .map((p, i) => (
                  <ProjectCard
                    key={p._id || i}
                    project={p}
                    isAdmin={true}
                    onDelete={() => openDeleteDialog("project", p._id)}
                    onEdit={() => openEdit(p, i)}
                  />
                ))}
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editProject && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 px-4">

          <div className="relative bg-gray-900 p-6 rounded-xl w-full max-w-md">

            <FaTimes
              onClick={() => setEditProject(null)}
              className="absolute top-3 right-3 text-gray-400 cursor-pointer hover:text-red-500"
            />

            <h2 className="text-xl text-cyan-400 mb-4">Edit Project</h2>
            <div
              onClick={() => editFileRef.current.click()}
              className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-cyan-400 
  flex items-center justify-center cursor-pointer 
  overflow-hidden hover:scale-105 transition shadow-[0_0_15px_cyan]"
            >
              {editProject.preview ? (
                <img
                  src={editProject.preview}
                  alt={editProject.projectName}
                  className="w-full h-full object-cover"
                />
              ) : editProject.imageUrl ? (
                <img
                  src={editProject.imageUrl}
                  alt={editProject.projectName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-cyan-400 text-sm">Upload</span>
              )}
            </div>

            <input
              type="file"
              ref={editFileRef}
              onChange={handleEditImage}
              className="hidden"
            />

            <input
              value={editProject.projectName}
              onChange={(e) => setEditProject({ ...editProject, projectName: e.target.value })}
              className={input}
              placeholder="Project Name"
            />

            <input
              value={editProject.projectUrl}
              onChange={(e) => setEditProject({ ...editProject, projectUrl: e.target.value })}
              className={input}
              placeholder="Project URL"
            />

            <textarea
              value={editProject.description}
              onChange={(e) => setEditProject({ ...editProject, description: e.target.value })}
              className={input}
              placeholder="Description"
            />

            <button onClick={updateProject} className={btn} disabled={updating}>
              {updating ? (
                <CircularProgress size={20} className="mx-auto text-black" />
              ) : (
                "Update"
              )}
            </button>

          </div>
        </div>
      )}

      {/* MESSAGES */}
      <div className="max-w-7xl w-full mx-auto px-4 pb-20">
        <h2 className="text-xl text-green-400 mb-6">Messages</h2>

        {loadingMessages ? (
          <div className="flex flex-col gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-900 p-5 rounded-xl">
                <Skeleton variant="text" width="40%" />
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="rectangular" height={60} className="mt-2" />
              </div>
            ))}
          </div>
        ) : messages.length > 0 ? (
          <div className="flex flex-col gap-4"> {/* ← Added spacing here */}
            {messages.map((m, i) => (
              <div
                key={m._id}
                className="bg-gray-900 p-5 rounded-xl shadow-lg shadow-green-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(34,197,94,0.8)]"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold">{m.userName}</h3>
                    <p className="text-gray-400 text-sm">{m.email}</p>
                  </div>

                  <div className="flex gap-4 items-center">
                    {m.open ? (
                      <FaChevronUp onClick={() => toggleMsg(i)} className="cursor-pointer" />
                    ) : (
                      <FaChevronDown onClick={() => toggleMsg(i)} className="cursor-pointer" />
                    )}
                    <FaTrash
                      onClick={() => openDeleteDialog("message", m._id)}
                      className="text-red-500 cursor-pointer"
                    />
                  </div>
                </div>

                {m.open && (
                  <p className="mt-4 border-t pt-3 text-gray-300">
                    {m.userMessage}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No messages available.</p>
        )}
      </div>
      <DeleteDialog
        open={deleteDialogOpen}
        type={deleteTarget.type}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
      <ViewBookingsModal open={viewBookingsOpen} onClose={() => setViewBookingsOpen(false)} />
    </div>
  );
}

const input = "w-full mb-3 p-2 bg-black border border-cyan-400 rounded";
const btn = "bg-cyan-400 text-black py-2 px-4 rounded w-full";