import { useState, useCallback, useRef } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import InputField from '../Auth/common/InputField';
import Button from '../Auth/common/Button';
import { useAuth } from '@/app/providers/AuthProvider';

interface LoginFormProps {
    onSwitchToRegister?: () => void;
    onSuccess?: () => void;
}

const LoginForm = ({ onSwitchToRegister, onSuccess }: LoginFormProps) => {
    const { login, loginWithGoogle } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const emailRef = useRef('');
    const passwordRef = useRef('');

    const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        emailRef.current = e.target.value;
    }, []);

    const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        passwordRef.current = e.target.value;
    }, []);

    const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !loading) {
            handleSubmit();
        }
    }, [loading]);

    // Xử lý đăng nhập bằng Email/Pass
    const handleSubmit = useCallback(async () => {
        setError('');
        setLoading(true);
        try {
            await login(emailRef.current, passwordRef.current);
            if (onSuccess) onSuccess();
            else window.location.href = '/';
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    }, [login, onSuccess]);

    // Xử lý đăng nhập bằng Google
    const loginGoogle = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            setError('');
            try {
                if (loginWithGoogle) {
                    await loginWithGoogle(tokenResponse.access_token);
                    if (onSuccess) onSuccess();
                    else window.location.href = '/';
                }
            } catch (err: any) {
                setError(err.message || 'Google login failed');
            }
        },
        onError: () => {
            setError('Google Login Failed from Popup');
        }
    });

    const handleGoogleLogin = useCallback(() => {
        loginGoogle();
    }, [loginGoogle]);

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mt-2 mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    Welcome back
                </h2>
                <p className="text-gray-600 text-[15px]">
                    Enter your details to sign in to VoyAIage.
                </p>
            </div>

            {/* Error Message */}
            {error && <div className="mb-4 text-red-500 text-sm bg-red-50 p-2 rounded">{error}</div>}

            {/* Form Login */}
            <div className="space-y-4 mb-5">
                <InputField
                    type="email"
                    placeholder="Email"
                    defaultValue={emailRef.current}
                    onChange={handleEmailChange}
                    onKeyPress={handleKeyPress}
                />

                <InputField
                    isPassword
                    placeholder="Password"
                    defaultValue={passwordRef.current}
                    onChange={handlePasswordChange}
                    onKeyPress={handleKeyPress}
                />

                <Button className="mt-2 w-full" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Logging in...' : 'Continue'}
                </Button>
            </div>


            {/* Divider OR */}
            <div className="relative flex items-center justify-center mb-5">
                <div className="border-t border-gray-300 w-full"></div>
                <span className="bg-white px-3 text-xs text-gray-500 uppercase font-medium">
                    or
                </span>
                <div className="border-t border-gray-300 w-full"></div>
            </div>

            {/* Google Login Button */}
            <button
                onClick={handleGoogleLogin}
                type="button"
                className="w-full flex items-center justify-center gap-3 
                           bg-white border border-gray-300 rounded-xl p-3 
                           text-gray-700 font-semibold hover:bg-gray-50 
                           transition-all duration-200 mb-5"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                    />
                    <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                    />
                    <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                    />
                    <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                    />
                </svg>
                Continue with Google
            </button>

            {/* Move to Register */}
            <div className="mt-6 text-center text-[15px] text-gray-600">
                Don't have an account?
                {onSwitchToRegister ? (
                    <button
                        onClick={onSwitchToRegister}
                        className="ml-1 font-semibold text-black hover:underline"
                    >
                        Sign up
                    </button>
                ) : (
                    <a href="/register" className="ml-1 font-semibold text-black hover:underline">
                        Sign up
                    </a>
                )}
            </div>
        </div>
    );
};

export default LoginForm;