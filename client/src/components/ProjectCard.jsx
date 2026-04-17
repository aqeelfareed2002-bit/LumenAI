import { useState } from "react";
import { FaTrash, FaEdit, FaTimes } from "react-icons/fa";

export default function ProjectCard({ project, onDelete, onEdit, isAdmin }) {
  const [openDialog, setOpenDialog] = useState(false);

  if (!project) return null;

  return (
    <>
      {/* CARD */}
      <div
        className="bg-gray-800 rounded-xl overflow-hidden shadow-lg relative cursor-pointer
                   transition-transform duration-300 transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,255,255,0.5)]"
        onClick={() => setOpenDialog(true)}
      >
        {/* IMAGE */}
        <img
          src={project.preview || project.imageUrl || "/placeholder.png"}
          alt={project.projectName}
          className="w-full h-48 object-cover"
        />

        {/* TEXT */}
        <div className="p-5">
          <h3 className="text-xl font-semibold mb-2 text-cyan-400">{project.projectName}</h3>
        </div>

        {/* ADMIN ICONS */}
        {isAdmin && (
          <div className="absolute bottom-3 right-3 flex gap-2 opacity-80">
            <FaEdit
              onClick={(e) => {
                e.stopPropagation();
                onEdit(project);
              }}
              className="text-yellow-400 cursor-pointer hover:text-yellow-200"
            />
            <FaTrash
              onClick={(e) => {
                e.stopPropagation();
                onDelete(project._id);
              }}
              className="text-red-500 cursor-pointer hover:text-red-400"
            />
          </div>
        )}
      </div>

      {/* DIALOG */}
      {openDialog && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 px-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-lg p-6 relative">
            {/* CLOSE BUTTON */}
            <FaTimes
              onClick={() => setOpenDialog(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-red-500 cursor-pointer text-lg"
            />

            {/* PROJECT DETAILS */}
            <img
              src={project.imageUrl || "/placeholder.png"}
              alt={project.projectName}
              className="w-full h-56 object-cover rounded-lg mb-4 mt-6"
            />
            <h2 className="text-2xl text-cyan-400 font-bold mb-2">{project.projectName}</h2>
            <p className="text-gray-300 mb-4">{project.description}</p>
            {project.projectUrl && (
              <a
                href={
                  project.projectUrl?.startsWith("http://") || project.projectUrl?.startsWith("https://")
                    ? project.projectUrl
                    : `https://${project.projectUrl}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline"
              >
                Visit Project
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}