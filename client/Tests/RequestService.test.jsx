
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import RequestService from "../src/Pages/RequestService";
import requestReducer from "../src/Features/RequestSlice";

describe("RequestService", () => {

    it("should render the Request Service page", () => {
        const store = configureStore({
            reducer: {
                requests: requestReducer
            }
        });

        render(
            <Provider store={store}>
                <MemoryRouter>
                    <RequestService />
                </MemoryRouter>
            </Provider>
        );

        expect(
            screen.getByRole("heading", { name: "Request a Service" })
        ).toBeInTheDocument();
    });

    it("should display all form fields", () => {
        const store = configureStore({
            reducer: {
                requests: requestReducer
            }
        });

        render(
            <Provider store={store}>
                <MemoryRouter>
                    <RequestService />
                </MemoryRouter>
            </Provider>
        );

        expect(screen.getByText("Service Type")).toBeInTheDocument();
        expect(screen.getByText("Problem Description")).toBeInTheDocument();
        expect(screen.getByText("Service Address")).toBeInTheDocument();
        expect(screen.getByText("Preferred Date")).toBeInTheDocument();
        expect(screen.getByText("Property Type")).toBeInTheDocument();
        expect(screen.getByText("Urgency Level")).toBeInTheDocument();
    });

    it("should display the Submit Request button", () => {
        const store = configureStore({
            reducer: {
                requests: requestReducer
            }
        });

        render(
            <Provider store={store}>
                <MemoryRouter>
                    <RequestService />
                </MemoryRouter>
            </Provider>
        );

        expect(
            screen.getByRole("button", { name: "Submit Request" })
        ).toBeInTheDocument();
    });

});
