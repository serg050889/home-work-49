import { render, screen, waitFor } from "@testing-library/react";
import UserProfile from "./UserProfile";
import { vi } from "vitest";

// Мокуємо fetch
global.fetch = vi.fn();

describe("UserProfile component", () => {
    afterEach(() => {
        vi.clearAllMocks();
    });

    it("відображає індикатор завантаження", () => {
        fetch.mockImplementation(() => new Promise(() => {})); // зависаючий проміс
        render(<UserProfile />);
        expect(screen.getByText(/Завантаження.../i)).toBeInTheDocument();
    });

    it("коректно відображає дані користувача після успішного запиту", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                name: "Leanne Graham",
                email: "leanne@example.com",
                address: { city: "Gwenborough" },
            }),
        });

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
            expect(screen.getByText(/leanne@example.com/i)).toBeInTheDocument();
            expect(screen.getByText(/Gwenborough/i)).toBeInTheDocument();
        });
    });

    it("відображає повідомлення про помилку при невдалому запиті", async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
        });

        render(<UserProfile />);

        await waitFor(() => {
            expect(screen.getByText(/Помилка:/i)).toBeInTheDocument();
        });
    });
});