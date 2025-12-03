import { useState } from 'react';
import InputField from '../Auth/common/InputField';
import Button from '../Auth/common/Button';
import { useAuth } from '@/app/providers/AuthProvider';

interface LoginFormProps {
    onSwitchToRegister?: () => void;
    onSuccess?: () => void;
}

const LoginForm = ({ onSwitchToRegister, onSuccess }: LoginFormProps) => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            // Call success callback if provided, otherwise redirect to landing page
            if (onSuccess)
                onSuccess();
            else 
                window.location.href = '/';
            
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mt-6">
                <h2 className="text-3xl font-bold 
                               text-gray-900 mb-2 
                               leading-tight">
                    Log in or create an account
                </h2>

                <p className="text-gray-600 text-[15px]">
                    Enter your details to sign up or log in to VoyAIage.
                </p>
            </div>

            {/* Form Login */}
            <div className="mt-8 space-y-4">
                {error && <div className="text-red-500 text-sm">{error}</div>}

                <InputField
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <InputField
                    isPassword
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button className="mt-2" onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Logging in...' : 'Continue'}
                </Button>
            </div>

            {/* Move to Register */}
            <div className="mt-6 text-center 
                            text-[15px] text-gray-600">
                Don't have an account?

                {onSwitchToRegister ? (
                    <button
                        onClick={onSwitchToRegister}
                        className="ml-1 font-semibold 
                                   text-black hover:underline"
                    >
                        Sign up
                    </button>
                ) : (

                    <a href="/register" className="ml-1 font-semibold 
                                                   text-black hover:underline">
                        Sign up
                    </a>
                )}
            </div>
        </div>
    );
};

export default LoginForm;
