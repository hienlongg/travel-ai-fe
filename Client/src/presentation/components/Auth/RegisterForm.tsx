import { useState, useCallback, useRef } from 'react';
import InputField from '../Auth/common/InputField';
import Button from '../Auth/common/Button';
import { useAuth } from '@/app/providers/AuthProvider';

interface RegisterFormProps {
    onSwitchToLogin?: () => void;
    onSuccess?: () => void;
}

const RegisterForm = ({ onSwitchToLogin, onSuccess }: RegisterFormProps) => {
    const { register } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const fullNameRef = useRef('');
    const emailRef = useRef('');
    const passwordRef = useRef('');

    const handleFullNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        fullNameRef.current = e.target.value;
    }, []);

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

    const handleSubmit = useCallback(async () => {
        setError('');
        setLoading(true);
        try {
            await register(emailRef.current, passwordRef.current, fullNameRef.current);
            // Call success callback if provided, otherwise switch to login or reload
            if (onSuccess)
                onSuccess();
            else if (onSwitchToLogin)
                onSwitchToLogin();
            else
                window.location.href = '/login';
            
        } catch (err: any) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    }, [register, onSuccess, onSwitchToLogin]);

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mt-6">
                <h2 className="text-3xl font-bold text-gray-900 
                               mb-2 leading-tight">
                    Create an account
                </h2>

                <p className="text-gray-600 text-[15px]">
                    Join VoyAIage to plan your next adventure.
                </p>
            </div>

            {/* Form Register */}
            <div className="mt-8 space-y-4">
                {error && <div className="text-red-500 text-sm">{error}</div>}

                <InputField
                    type="text"
                    placeholder="Full Name"
                    defaultValue={fullNameRef.current}
                    onChange={handleFullNameChange}
                    onKeyPress={handleKeyPress}
                />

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

                <Button className="mt-2" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Signing Up...' : 'Sign Up'}
                </Button>
            </div>

            {/* Back to Login */}
            <div className="mt-6 text-center 
                            text-[15px] text-gray-600">
                Already have an account?
                {onSwitchToLogin ? (
                    <button
                        onClick={onSwitchToLogin}
                        className="ml-1 font-semibold 
                                   text-black hover:underline"
                    >
                        Log in
                    </button>
                ) : (

                    <a href="/login" className="ml-1 font-semibold 
                                                text-black hover:underline">
                        Log in
                    </a>
                )}
            </div>
        </div>
    );
};

export default RegisterForm;
