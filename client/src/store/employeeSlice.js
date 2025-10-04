import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { employeeAPI } from '../services/api';

export const fetchEmployees = createAsyncThunk('employees/fetchAll', async () => {
  const response = await employeeAPI.getAll();
  return response.data;
});

export const createEmployee = createAsyncThunk('employees/create', async (data) => {
  const response = await employeeAPI.create(data);
  return response.data;
});

export const updateEmployee = createAsyncThunk('employees/update', async ({ id, data }) => {
  const response = await employeeAPI.update(id, data);
  return response.data;
});

export const deleteEmployee = createAsyncThunk('employees/delete', async (id) => {
  await employeeAPI.delete(id);
  return id;
});

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        const index = state.list.findIndex(emp => emp.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(emp => emp.id !== action.payload);
      });
  },
});

export default employeeSlice.reducer;
