import React from 'react';
import LoginForm from '../components/Auth/LoginForm';

const LoginPage = () => {
    return (
        <div className="min-h-screen flex items-center 
                        justify-center bg-gray-50 p-4">
            <div className="w-full max-w-[480px] 
                            bg-white rounded-3xl 
                            shadow-xl p-8 md:p-10">
                <LoginForm />
            </div>
        </div>
    );
};

export default LoginPage;
