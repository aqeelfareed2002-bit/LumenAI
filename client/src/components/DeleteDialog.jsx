import React from "react";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from "@mui/material";

export default function DeleteDialog({ open, type, onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          backgroundColor: "rgb(31 41 55)", // Tailwind bg-gray-800
          color: "white",
          borderRadius: 2, // rounded-xl
        },
      }}
    >
      <DialogTitle sx={{ color: "red" }}>
        Delete {type === "project" ? "Project" : "Message"}?
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: "gray" }}>
          Are you sure you want to delete this {type === "project" ? "project" : "message"}?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          sx={{
            color: "cyan",
            borderColor: "cyan",
            "&:hover": { backgroundColor: "rgba(6,182,212,0.1)" },
          }}
          variant="outlined"
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          sx={{
            color: "white",
            backgroundColor: "red",
            "&:hover": { backgroundColor: "#b91c1c" },
          }}
          variant="contained"
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}