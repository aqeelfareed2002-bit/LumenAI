import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);

    // Check localStorage on page load
    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        const savedToken = localStorage.getItem("token");
        const savedAdmin = localStorage.getItem("isAdmin");

        if (savedAdmin === "true") {
            setIsAdmin(true);
        }

        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (userData, token, admin = false) => {
        if (admin) {
            localStorage.setItem("isAdmin", "true");
            setIsAdmin(true);
            setUser({ email: import.meta.env.VITE_ADMIN_EMAIL, name: "Admin" });
        } else {
            localStorage.setItem("user", JSON.stringify(userData));
            localStorage.setItem("token", token);
            setUser(userData);
        }
    };

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("isAdmin");
        setUser(null);
        setIsAdmin(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAdmin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);