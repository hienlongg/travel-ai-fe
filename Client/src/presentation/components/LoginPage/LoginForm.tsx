import React, { useState } from 'react';

interface LoginFormProps {
    onSwitchToRegister?: () => void;
}

const LoginForm = ({ onSwitchToRegister }: LoginFormProps) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mt-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    Log in or create an account
                </h2>
                <p className="text-gray-600 text-[15px]">
                    Enter your details to sign up or log in to VoyAIage.
                </p>
            </div>

            {/* Form Input Group */}
            <div className="mt-8 space-y-4">

                {/* Email Input */}
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                />

                {/* Password Input Wrapper */}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all pr-12"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                        {showPassword ? (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                        )}
                    </button>
                </div>

                <div className="flex justify-end">
                    <a href="#" className="text-sm font-medium text-gray-500 hover:text-black">Forgot password?</a>
                </div>

                <button className="w-full py-3.5 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors mt-2">
                    Continue
                </button>
            </div>

            {/* Divider */}
            <div className="relative my-6 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <span className="relative bg-white px-4 text-sm text-gray-500">or</span>
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                </button>

                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium text-gray-700">
                    <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor">
                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 46.9 97.6 82.8 97.6 34 .3 39.9-20.9 83.2-21 41.7.3 49.3 21 84.1 21 33.3 0 67.2-61.1 82.5-97 2-4.9-39.7-16-39.7-65.4zm-64.3-156c12.2-18.1 19.3-39.2 19.3-61.9-22 1.4-46.7 13.9-63.1 33.7-14.3 16.5-19.4 42-19.4 61.2 24.3 2.1 48-13 63.2-33z" />
                    </svg>
                    Continue with Apple
                </button>
            </div>

            {/* MỚI: Dòng chuyển sang đăng ký */}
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

            {/* Footer Text */}
            <p className="mt-6 text-center text-xs text-gray-400 leading-relaxed px-4">
                By continuing, you agree to VoyAIage’s <a href="#" className="font-medium text-gray-500 hover:text-black">Terms of Service</a> and acknowledge you’ve read our <a href="#" className="font-medium text-gray-500 hover:text-black">Privacy Policy</a>.
            </p>
        </div>
    );
};

export default LoginForm;
