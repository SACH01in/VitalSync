import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const UserContext = createContext();

// API base URL - adjust this to match your server URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth';

// Configure axios defaults
axios.defaults.baseURL = API_BASE_URL.replace('/api/auth', '');
axios.defaults.withCredentials = true;

// Add token to requests
axios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);


export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Fetch user profile
            getProfile().catch(() => {
                // If profile fetch fails, clear token
                localStorage.removeItem('token');
                setUser(null);
            });
        }
    }, []);

    // Register user
    const register = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/register`, userData);
            setLoading(false);
            return response.data;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Registration failed');
            throw err;
        }
    };

    // Verify OTP
    const verifyOTP = async (email, otp) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/verify-otp`, { email, otp });
            setLoading(false);
            return response.data;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'OTP verification failed');
            throw err;
        }
    };

    // Send OTP
    const sendOTP = async (email) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/send-otp`, { email });
            setLoading(false);
            return response.data;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Failed to send OTP');
            throw err;
        }
    };

    // Login user
    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/login`, { email, password });
            const { token } = response.data;

            // Store token in localStorage
            localStorage.setItem('token', token);

            // Get user profile
            const profileResponse = await axios.get(`${API_BASE_URL}/profile`);
            const userData = profileResponse.data.user;

            // Set user state
            setUser({ ...userData, token });
            setLoading(false);

            return response.data;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Login failed');
            throw err;
        }
    };

    // Get user profile
    const getProfile = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`${API_BASE_URL}/profile`);
            const userData = response.data.user;
            setUser({ ...userData, token: localStorage.getItem('token') });
            setLoading(false);
            return userData;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Failed to fetch profile');
            throw err;
        }
    };

    // Reset password
    const resetPassword = async (email, newPassword) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post(`${API_BASE_URL}/reset-password`, { email, newPassword });
            setLoading(false);
            return response.data;
        } catch (err) {
            setLoading(false);
            setError(err.response?.data?.message || 'Password reset failed');
            throw err;
        }
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setError(null);
    };

    // Clear error
    const clearError = () => {
        setError(null);
    };

    const value = {
        user,
        loading,
        error,
        register,
        verifyOTP,
        sendOTP,
        login,
        getProfile,
        resetPassword,
        logout,
        clearError,
        isAuthenticated: !!user
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

// Custom hook to use the UserContext
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
};

export default UserContext;