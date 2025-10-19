import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  TextField,
  Button,
  Autocomplete,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const AddEmployeeDialog = ({ open, onClose }) => {
  const baseURL = import.meta.env.VITE_BASE_URL;
  const queryClient = useQueryClient();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    salary: "",
    role: null,
  });
  const [validationErrors, setValidationErrors] = useState({});

  const roleOptions = [
    { label: "HR", value: "HR" },
    { label: "Developer", value: "Developer" },
    { label: "Manager", value: "Manager" },
    { label: "Sales", value: "Sales" },
    { label: "Intern", value: "Intern" },
  ];

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear validation error when user starts typing
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({
        ...prev,
        [field]: false,
      }));
    }
  };

  const mutation = useMutation({
    mutationFn: async (formData) => {
      const response = await fetch(baseURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Failed to create employee!");
      }
      return data;
    },
    onError: (error) => {
      setSnackbar({
        open: true,
        message:
          error.message || "Something went wrong while creating employee!",
        severity: "error",
      });
    },
    onSuccess: (data) => {
      setSnackbar({
        open: true,
        message: data?.message || "Employee created successfully!",
        severity: "success",
      });
      queryClient.invalidateQueries({ queryKey: ["employee_details"] });
    },
  });

  const requiredFields = ["name", "email", "age", "salary", "role"];

  const handleSubmit = async () => {
    // Check for empty required fields and set validation errors
    const errors = {};
    let hasErrors = false;

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        errors[field] = true;
        hasErrors = true;
      }
    });

    setValidationErrors(errors);

    if (hasErrors) {
      setSnackbar({
        open: true,
        message: "Please fill all the required fields!",
        severity: "error",
      });
      return;
    }
    mutation.mutate(formData);
    setFormData({
      name: "",
      email: "",
      age: "",
      salary: "",
      role: null,
    });
    setValidationErrors({});
    onClose();
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      salary: "",
      role: null,
    });
    setValidationErrors({});
    onClose();
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        sx={{
          "& .MuiDialog-paper": {
            backgroundColor: "#FFFFFF",
            color: "#0E121A",
            border: "none",
            boxShadow: "0px 20px 30px 0px #00000066",
            padding: "0px",
            borderRadius: "10px",
          },
          "& .MuiDialogTitle-root": {
            padding: "15px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          },
          "& .MuiDialogContent-root": {
            padding: "30px 30px !important",
          },
          "& .MuiDialogActions-root": {
            padding: "0px 30px 20px 30px",
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
            gap: "8px",
          },
          "& .MuiInputLabel-asterisk": {
            color: "red",
          },
        }}
      >
        <div className="w-full h-full">
          <DialogTitle>
            <h1 className="text-[20px] font-bold text-[#0E121A]">
              Add Employee
            </h1>
            <IconButton
              onClick={onClose}
              size="small"
              sx={{
                color: "#0E121A",
                backgroundColor: "#96999E",
                padding: "5px",
                borderRadius: "50%",
                "&:hover": {
                  backgroundColor: "#96999E",
                },
              }}
            >
              <CloseIcon sx={{ fontSize: 13, color: "#FFFFFF" }} />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <div className="flex flex-col gap-4">
              <TextField
                label="Name"
                fullWidth
                required
                error={validationErrors.name}
                value={formData?.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                      borderColor: "red",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    "&.Mui-error": {
                      color: "red",
                    },
                  },
                }}
              />
              <TextField
                label="Email"
                fullWidth
                required
                type="email"
                error={validationErrors.email}
                value={formData?.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                      borderColor: "red",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    "&.Mui-error": {
                      color: "red",
                    },
                  },
                }}
              />
              <TextField
                label="Age"
                fullWidth
                required
                error={validationErrors.age}
                value={formData?.age}
                onChange={(e) => handleInputChange("age", e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                      borderColor: "red",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    "&.Mui-error": {
                      color: "red",
                    },
                  },
                }}
              />
              <TextField
                label="Salary"
                fullWidth
                required
                error={validationErrors.salary}
                value={formData?.salary}
                onChange={(e) => handleInputChange("salary", e.target.value)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                      borderColor: "red",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    "&.Mui-error": {
                      color: "red",
                    },
                  },
                }}
              />
              <Autocomplete
                options={roleOptions}
                value={
                  roleOptions?.find(
                    (option) => option?.value === formData?.role
                  ) || null
                }
                onChange={(event, newValue) =>
                  handleInputChange("role", newValue?.value || null)
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Role"
                    fullWidth
                    required
                    error={validationErrors.role}
                  />
                )}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-error .MuiOutlinedInput-notchedOutline": {
                      borderColor: "red",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    "&.Mui-error": {
                      color: "red",
                    },
                  },
                }}
              />
            </div>
          </DialogContent>
          <DialogActions>
            <Button variant="outlined" color="primary" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? (
                <CircularProgress size={20} />
              ) : (
                "Add"
              )}
            </Button>
          </DialogActions>
        </div>
      </Dialog>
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
    </>
  );
};

export default AddEmployeeDialog;
