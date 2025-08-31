import { useEffect, useState } from "react";

export default function UserProfile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
                if (!response.ok) {
                    throw new Error("Не вдалося завантажити дані");
                }
                const data = await response.json();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, []);

    if (loading) return <p>Завантаження...</p>;
    if (error) return <p style={{ color: "red" }}>Помилка: {error}</p>;
    if (!user) return null;

    return (
        <div>
            <h2>{user.name}</h2>
            <p>📧 {user.email}</p>
            <p>📍 {user.address.city}</p>
        </div>
    );
}