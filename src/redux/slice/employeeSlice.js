import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance/axiosInstance";
import { employeeEndPoint } from "../../api/apiUrl/apiUrl";

// action 
export const fetchAllEmployee = createAsyncThunk('employeeCRUD/fetchAllEmployee',
    async () => {
        const res = await axiosInstance.get(employeeEndPoint);
        return res?.data;
    }
)

export const addEmployee = createAsyncThunk('employeeCRUD/addEmployee',
    async (data) => {
        const res = await axiosInstance.post(employeeEndPoint, data);
        // console.log(res);
        return res?.data;
    }
)

export const fetchSpecificEmployee = createAsyncThunk('employeeCRUD/fetchSpecificEmployee',
    async (id) => {
        const url = employeeEndPoint + '/' + id;
        const res = await axiosInstance.get(url);
        return res?.data;
    }
)

export const deleteEmployee = createAsyncThunk('employeeCRUD/deleteEmployee',
    async (id) => {
        const url = employeeEndPoint + '/' + id;
        const res = await axiosInstance.delete(url);
        return res?.data;
    }
)

const initialValue = {
    isLoading: true,
    getData: null,
    error: null
}

export const employeeCRUDSlice = createSlice({
    name: 'employeeCRUD',
    initialState: initialValue,
    extraReducers: (builders) => {
        // data fetching 
        builders.addCase(fetchAllEmployee.pending, (state, action) => {
            state.isLoading = true;
        })

        builders.addCase(fetchAllEmployee.fulfilled, (state, action) => {
            state.isLoading = false;
            state.getData = action.payload;
            state.error = null;
        })

        builders.addCase(fetchAllEmployee.rejected, (state, action) => {
            state.isLoading = false;
            state.getData = null;
            state.error = action.error.message;
        })

        // data adding 
        builders.addCase(addEmployee.pending, (state, action) => {
            state.isLoading = true;
        })

        builders.addCase(addEmployee.fulfilled, (state, action) => {
            state.isLoading = false;
            state.getData = [];
            state.error = null;
        })

        builders.addCase(addEmployee.rejected, (state, action) => {
            state.isLoading = false;
            state.getData = [];
            state.error = action.error.message;
        })

        //specific data fetching
        builders.addCase(fetchSpecificEmployee.pending, (state, action) => {
            state.isLoading = true;
        })

        builders.addCase(fetchSpecificEmployee.fulfilled, (state, action) => {
            state.isLoading = false;
            state.getData = action.payload;
            state.error = null;
        })

        builders.addCase(fetchSpecificEmployee.rejected, (state, action) => {
            state.isLoading = false;
            state.getData = null;
            state.error = action.error.message;
        })

        //delete specific data
        builders.addCase(deleteEmployee.pending, (state, action) => {
            state.isLoading = true;
        })

        builders.addCase(deleteEmployee.fulfilled, (state, action) => {
            state.isLoading = false;
            state.getData = [];
            state.error = null;
        })

        builders.addCase(deleteEmployee.rejected, (state, action) => {
            state.isLoading = false;
            state.getData = [];
            state.error = action.error.message;
        })
    }
})

export default employeeCRUDSlice.reducer;