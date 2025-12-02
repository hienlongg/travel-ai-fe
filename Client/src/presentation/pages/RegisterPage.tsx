import React from 'react';
import RegisterForm from '../components/Auth/RegisterForm';

const RegisterPage = () => {
    return (
        <div className="min-h-screen flex items-center 
                        justify-center bg-gray-50 p-4">
            <div className="w-full max-w-[480px] bg-white 
                            rounded-3xl shadow-xl p-8 md:p-10">
                <RegisterForm />
            </div>
        </div>
    );
};

export default RegisterPage;
