import InputField from '../Auth/common/InputField';
import Button from '../Auth/common/Button';

interface RegisterFormProps {
    onSwitchToLogin?: () => void;
}

const RegisterForm = ({ onSwitchToLogin }: RegisterFormProps) => {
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

                <InputField
                    type="text"
                    placeholder="Full Name"
                />

                <InputField
                    type="email"
                    placeholder="Email"
                />

                <InputField
                    isPassword
                    placeholder="Password"
                />

                <Button className="mt-2">
                    Sign Up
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
