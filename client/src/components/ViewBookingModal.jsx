import React, { useState, useEffect } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  TableContainer, TablePagination, IconButton, Skeleton, Typography, Box, Paper
} from "@mui/material";
import { FaTrash } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5"; // Cross icon
import axios from "axios";
import { useTheme } from "@mui/material/styles";
import { useMediaQuery } from "@mui/material";

const DEFAULT_API = import.meta.env.VITE_API_URL || "";

export default function ViewBookingsModal({ open, onClose }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${DEFAULT_API}/api/booking/all`);
      setBookings(data.bookings || []);
    } catch (err) {
      console.error(err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchBookings();
  }, [open]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${DEFAULT_API}/api/booking/delete/${id}`);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (!open) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        bgcolor: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "start",
        pt: 10,
        zIndex: 50,
        px: 2,
        overflow: "auto"
      }}
    >
      <Paper sx={{ width: "100%", maxWidth: 800, p: 3, borderRadius: 2, bgcolor: "#262644", color: "white" }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h6" sx={{ color: "white" }}>All Bookings</Typography>
          <IconButton onClick={onClose} sx={{ color: "cyan" }}>
            <IoCloseSharp size={24} />
          </IconButton>
        </Box>

        {/* Table */}
        <TableContainer>
          <Table size={isMobile ? "small" : "medium"}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "white" }}>User Name</TableCell>
                <TableCell sx={{ color: "white" }}>Date</TableCell>
                <TableCell sx={{ color: "white" }}>Start Time</TableCell>
                <TableCell sx={{ color: "white" }}>End Time</TableCell>
                <TableCell sx={{ color: "white" }}>Action</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading
                ? Array.from(new Array(rowsPerPage)).map((_, i) => (
                    <TableRow key={i}>
                      {Array.from(new Array(5)).map((__, j) => (
                        <TableCell key={j}>
                          <Skeleton sx={{ bgcolor: "#1f1f3d" }} />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                : bookings.length === 0
                ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ color: "white" }}>
                      No Bookings Found
                    </TableCell>
                  </TableRow>
                )
                : bookings
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((b) => (
                      <TableRow key={b._id}>
                        <TableCell sx={{ color: "white" }}>{b.userName}</TableCell>
                        <TableCell sx={{ color: "white" }}>{new Date(b.date).toLocaleDateString()}</TableCell>
                        <TableCell sx={{ color: "white" }}>{b.startTime}</TableCell>
                        <TableCell sx={{ color: "white" }}>{b.endTime}</TableCell>
                        <TableCell>
                          <IconButton
                            onClick={() => handleDelete(b._id)}
                            sx={{ color: "red" }}
                          >
                            <FaTrash />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={bookings.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 20]}
          sx={{
            color: "white",
            "& .MuiTablePagination-actions .MuiIconButton-root": { color: "white" },
            "& .MuiSelect-select, & .MuiInputBase-root, & .MuiTablePagination-displayedRows": { color: "white" },
            "& .MuiTablePagination-selectIcon": { color: "white" }
          }}
        />
      </Paper>
    </Box>
  );
}