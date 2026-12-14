
import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../Features/UserSlice";
import requestsReducer from "../Features/RequestSlice";

export const store = configureStore({
    reducer: {
        users: usersReducer,
        requests: requestsReducer,
    },
});
