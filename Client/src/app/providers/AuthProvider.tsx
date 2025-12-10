
import { useGoogleLogin } from '@react-oauth/google'; 
import { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from 'react';
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';


// Định nghĩa kiểu dữ liệu User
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

// Lấy API URL từ biến môi trường
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // 1. SETUP GOOGLE LOGIN
    const loginWithGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                setLoading(true);
                
                // Dùng fetch thay vì axios
                const response = await fetch(`${API_URL}/api/auth/google`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include', // [QUAN TRỌNG] Để gửi/nhận cookie session
                    body: JSON.stringify({ token: tokenResponse.access_token }),
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Google Login failed');
                }

                setUser(data.user);

            } catch (error) {
                console.error("Google Login Backend Error:", error);
                alert("Google Login failed via Backend");
            } finally {
                setLoading(false);
    const checkAuth = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE}/api/auth/me`, {
                credentials: 'include',
            });
            if (response.ok) {
                const text = await response.text();
                const data = text ? JSON.parse(text) : {};
                setUser(data.user || null);
            } else {
                setUser(null);
            }
        },
        onError: () => {
            console.log('Google Login Failed from Popup');
            setLoading(false);
        }
    });

    // 2. HÀM LOGIN THƯỜNG
    const login = async (email: string, plainPassword: string) => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include', // [QUAN TRỌNG]
                body: JSON.stringify({ email, plain_password: plainPassword }),
            });

            const data = await response.json();
    const login = useCallback(async (email: string, plainPassword: string) => {
        const response = await fetch(`${API_BASE}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email: email, plain_password: plainPassword }),
        });

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            setUser(data.user);
        } catch (error: any) {
            console.error("Login error:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // 3. HÀM ĐĂNG KÝ
   const register = async (email: string, plainPassword: string, name: string) => { // Thêm name
    setLoading(true);
    try {
        const response = await fetch(`${API_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, plain_password: plainPassword, name }), // Gửi name lên server
        setUser(data.user);
    }, []);

    const register = useCallback(async (email: string, plainPassword: string) => {
        const response = await fetch(`${API_BASE}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email: email, plain_password: plainPassword }),
        });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            setUser(data.user);
        } catch (error: any) {
            console.error("Register error:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // 4. HÀM LOGOUT
    const logout = async () => {
        try {
            await fetch(`${API_BASE}/api/auth/logout`, {
                method: 'POST',
                credentials: 'include', // [QUAN TRỌNG] Để xóa cookie session
            });
            setUser(null);
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    // 5. CHECK AUTH (Khi F5 trang)
    const checkAuth = async () => {
        try {
            const response = await fetch(`${API_URL}/api/auth/me`, {
                method: 'GET',
                credentials: 'include',
            });

            if (response.ok) {
                const data = await response.json();
                // Nếu backend trả về user: null -> set null
                // Nếu backend trả về user object -> set user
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