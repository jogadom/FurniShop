
import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = (props) => {
    // 🔥 FIX: Initialize state from localStorage to persist login on refresh
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [userId, setUserID] = useState(() => {
        return sessionStorage.getItem("userId") || 0;
    });

    const [product, setProduct] = useState([]);
    const [msg, setMsg] = useState("");
    const [url, setUrl] = useState(`http://localhost:8080/product/getAll`);

    useEffect(() => {
        axios.get(url)
            .then(res => {
                setProduct(res.data.data || []);
                setMsg(res.data.message);
            })
            .catch(err => console.error("Fetch products error:", err));
    }, [url]);

    const searchName = (keyword) => {
        axios.get(`http://localhost:8080/product/searchBTitle?keyword=${keyword}`)
            .then(response => setProduct(response.data.data));
    };

    const getId = (id) => {
        setUserID(id);
        sessionStorage.setItem("userId", id);
    };

    // 🔥 FIX: Accept the full userData object (contains username AND role)
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    };

   // Inside ThemeContext.js

    const logout = () => {
    // 1. Clear the React state immediately
    setUser(null);
    setUserID(0);

    // 2. Clear all browser storage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    sessionStorage.clear();

    // 3. Optional: Only call the backend if you have a specific reason to.
    // If you must call it, ensure the token is included in the header.
};

    return (
        <ThemeContext.Provider value={{
            product, msg, setUrl, searchName,
            login, logout, getId, userId, user
        }}>
            {props.children}
        </ThemeContext.Provider>
    );
};