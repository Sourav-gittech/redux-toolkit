import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "../slice/employeeSlice";

const store = configureStore({
    reducer: {
        storeEmployee: employeeReducer
    }
})

export default store;