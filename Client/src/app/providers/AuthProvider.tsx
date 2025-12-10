import { useGoogleLogin } from '@react-oauth/google';
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// 1. CẤU HÌNH API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// 2. ĐỊNH NGHĨA TYPE
interface User {
    user_id: string;
    email: string;
    role: string;
    avatar?: string;
    name?: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, plainPassword: string) => Promise<void>;
    loginWithGoogle: () => void;
    register: (email: string, plainPassword: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // --- A. GOOGLE LOGIN ---
    const loginWithGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                setLoading(true);
                const response = await fetch(`${API_URL}/api/auth/google`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include', // Quan trọng để nhận cookie
                    body: JSON.stringify({ token: tokenResponse.access_token }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Google Login failed');
                }

                setUser(data.user);
            } catch (error) {
                console.error("Google Login Backend Error:", error);
                alert("Đăng nhập Google thất bại!");
            } finally {
                setLoading(false);
            }
        },
        onError: () => {
            console.log('Google Login Failed from Popup');
            setLoading(false);
        }
    });

    // --- B. LOGIN THƯỜNG ---
    const login = async (email: string, plainPassword: string) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ email, plain_password: plainPassword }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Đăng nhập thất bại');
            }

            setUser(data.user);
        } catch (error) {
            console.error("Login error:", error);
            throw error; // Ném lỗi để component UI (Login Form) bắt được và hiển thị
        } finally {
            setLoading(false);
        }
    };

    // --- C. ĐĂNG KÝ ---
    const register = async (email: string, plainPassword: string, name: string) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ email, plain_password: plainPassword, name }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Đăng ký thất bại');
            }

            setUser(data.user);
        } catch (error) {
            console.error("Register error:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // --- D. LOGOUT ---
    const logout = async () => {
        try {
            await fetch(`${API_URL}/api/auth/logout`, {
                method: 'POST',
                credentials: 'include',
            });
            setUser(null);
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    // --- E. CHECK AUTH (Khi F5 trang) ---
    const checkAuth = async () => {
        try {
            // Không set loading=true ở đây để tránh nháy màn hình nếu đang load ngầm
            const response = await fetch(`${API_URL}/api/auth/me`, {
                method: 'GET',
                credentials: 'include',
            });

            if (response.ok) {
                const data = await response.json();
                setUser(data.user);
            } else {
                setUser(null);
            }
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Chạy checkAuth 1 lần khi mount
    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            loginWithGoogle,
            register,
            logout,
            checkAuth
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};