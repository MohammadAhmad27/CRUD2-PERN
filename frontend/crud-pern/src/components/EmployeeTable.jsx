import { useState } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Snackbar,
  Alert,
  Button,
} from "@mui/material";
import { EditOutlined, DeleteOutlineOutlined } from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import AddEmployeeDialog from "./AddEmployeeDialog";
import EditEmployeeDialog from "./EditEmployeeDialog";

const EmployeeTable = ({ data = [] }) => {
  const baseURL = import.meta.env.VITE_BASE_URL;
  const queryClient = useQueryClient();
  const [openAddEmployeeDialog, setOpenAddEmployeeDialog] = useState(false);
  const [openEditEmployeeDialog, setOpenEditEmployeeDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleOpenAddEmployeeDialog = () => {
    setOpenAddEmployeeDialog(true);
  };
  const handleCloseAddEmployeeDialog = () => {
    setOpenAddEmployeeDialog(false);
  };

  const handleOpenEditEmployeeDialog = (id) => {
    setOpenEditEmployeeDialog(true);
    setSelectedEmployee(id);
  };
  const handleCloseEditEmployeeDialog = () => {
    setOpenEditEmployeeDialog(false);
  };

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const mutation = useMutation({
    mutationFn: async (id) => {
      const response = await fetch(baseURL + "/" + id, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Failed to delete employee!");
      }
      return data;
    },
    onError: (error) => {
      setSnackbar({
        open: true,
        message: error.message || "Something went wrong while deleting.",
        severity: "error",
      });
    },
    onSuccess: (data) => {
      setSnackbar({
        open: true,
        message: data?.message || "Employee deleted successfully!",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["employee_details"] });
    },
  });

  const handleDelete = (id) => {
    mutation.mutate(id);
  };

  if (!data?.data?.length) {
    return <p>You don't have any data!</p>;
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="outlined" onClick={handleOpenAddEmployeeDialog}>
        Add Employee
      </Button>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="employee table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="center">Name</TableCell>
              <TableCell align="center">Email</TableCell>
              <TableCell align="center">Age</TableCell>
              <TableCell align="center">Salary</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.data?.map((item) => (
              <TableRow key={item?.id}>
                <TableCell align="center" component="th" scope="row">
                  {item?.id}
                </TableCell>
                <TableCell align="center">{item?.name}</TableCell>
                <TableCell align="center">{item?.email}</TableCell>
                <TableCell align="center">{item?.age}</TableCell>
                <TableCell align="center">
                  {Number(item?.salary).toFixed(0)}
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <DeleteOutlineOutlined
                    sx={{ cursor: "pointer", color: "#FF0000" }}
                    onClick={() => handleDelete(item?.id)}
                  />
                  <EditOutlined
                    sx={{ cursor: "pointer" }}
                    onClick={() => handleOpenEditEmployeeDialog(item?.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <AddEmployeeDialog
        open={openAddEmployeeDialog}
        onClose={handleCloseAddEmployeeDialog}
      />

      <EditEmployeeDialog
        open={openEditEmployeeDialog}
        onClose={handleCloseEditEmployeeDialog}
        selectedEmployeeId={selectedEmployee || null}
      />
    </div>
  );
};

export default EmployeeTable;
