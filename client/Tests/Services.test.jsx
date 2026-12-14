
import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import Services from "../src/Pages/Services";

describe("Services", () => {

    it("should render the Services page", () => {
        render(
            <MemoryRouter>
                <Services />
            </MemoryRouter>
        );

        expect(
            screen.getByRole("heading", { name: "Our Services" })
        ).toBeInTheDocument();
    });

    it("should display all four services", () => {
        render(
            <MemoryRouter>
                <Services />
            </MemoryRouter>
        );

        expect(screen.getByText("Plumbing")).toBeInTheDocument();
        expect(screen.getByText("Electrical")).toBeInTheDocument();
        expect(screen.getByText("AC Maintenance")).toBeInTheDocument();
        expect(screen.getByText("General Repairs")).toBeInTheDocument();
    });

    it("should display the service descriptions", () => {
        render(
            <MemoryRouter>
                <Services />
            </MemoryRouter>
        );

        expect(screen.getByText("Repair water pipes, taps and leaks.")).toBeInTheDocument();
        expect(screen.getByText("Electrical repairs and installations.")).toBeInTheDocument();
        expect(screen.getByText("Air conditioning repair and cleaning.")).toBeInTheDocument();
        expect(screen.getByText("Different home maintenance repairs.")).toBeInTheDocument();
    });

    it("should display four Request Service links", () => {
        render(
            <MemoryRouter>
                <Services />
            </MemoryRouter>
        );

        const links = screen.getAllByRole("link", {
            name: "Request Service"
        });

        expect(links).toHaveLength(4);

        links.forEach((link) => {
            expect(link).toHaveAttribute("href", "/request-service");
        });
    });

});
