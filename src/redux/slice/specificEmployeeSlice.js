import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchSpecificEmployee = createAsyncThunk('specificEmployee/fetchSpecificEmployee',
    async (id) => {
        const url = employeeEndPoint + '/' + id;
        const res = await axiosInstance.get(url);
        return res?.data;
    }
)

const initialValue = {
    isLoading: true,
    getData: null,
    error: null
}

export const specificEmployeeSlice = createSlice({
    name: 'specificEmployee',
    initialState: initialValue,
    extraReducers: (builders) => {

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
    }
})

export default specificEmployeeSlice.reducer;