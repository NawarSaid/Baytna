
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import MyRequests from "../src/Pages/MyRequests";
import requestReducer from "../src/Features/RequestSlice";

describe("MyRequests", () => {

    const renderMyRequests = () => {
        const store = configureStore({
            reducer: {
                requests: requestReducer
            }
        });

        return render(
            <Provider store={store}>
                <MemoryRouter>
                    <MyRequests />
                </MemoryRouter>
            </Provider>
        );
    };

    it("should render the My Requests page", () => {
        localStorage.setItem("user", JSON.stringify({ _id: "123" }));

        renderMyRequests();

        expect(
            screen.getByRole("heading", { name: "My Requests" })
        ).toBeInTheDocument();
    });

    it("should display a login message when the user is not logged in", async () => {
        localStorage.removeItem("user");

        renderMyRequests();

        expect(
            await screen.findByText("Please login to view your requests.")
        ).toBeInTheDocument();
    });

    it("should display a message when there are no requests", async () => {
        localStorage.setItem("user", JSON.stringify({ _id: "123" }));

        renderMyRequests();

        expect(
            await screen.findByText(
                "You have not submitted any service requests yet."
            )
        ).toBeInTheDocument();
    });

});
