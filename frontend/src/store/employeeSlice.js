import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../api/employeeApi';

const getErrorMessage = (error) =>
  error.response?.data?.message || error.message || 'Something went wrong';

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const res = await getEmployees(params);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const addEmployee = createAsyncThunk(
  'employees/add',
  async (employeeData, { rejectWithValue }) => {
    try {
      const res = await createEmployee(employeeData);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const editEmployee = createAsyncThunk(
  'employees/edit',
  async ({ id, employeeData }, { rejectWithValue }) => {
    try {
      const res = await updateEmployee(id, employeeData);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const removeEmployee = createAsyncThunk(
  'employees/remove',
  async (id, { rejectWithValue }) => {
    try {
      await deleteEmployee(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    items: [],
    loading: false,
    submitting: false,
    error: null,
    search: '',
    statusFilter: 'All',
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all employees
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add employee
      .addCase(addEmployee.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.submitting = false;
        state.items.unshift(action.payload);
      })
      .addCase(addEmployee.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })

      // Edit employee
      .addCase(editEmployee.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(editEmployee.fulfilled, (state, action) => {
        state.submitting = false;
        const index = state.items.findIndex((emp) => emp._id === action.payload._id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(editEmployee.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })

      // Delete employee
      .addCase(removeEmployee.pending, (state) => {
        state.submitting = true;
        state.error = null;
      })
      .addCase(removeEmployee.fulfilled, (state, action) => {
        state.submitting = false;
        state.items = state.items.filter((emp) => emp._id !== action.payload);
      })
      .addCase(removeEmployee.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      });
  },
});

export const { setSearch, setStatusFilter, clearError } = employeeSlice.actions;
export default employeeSlice.reducer;