import InputField from '../Auth/common/InputField';
import Button from '../Auth/common/Button';

interface LoginFormProps {
    onSwitchToRegister?: () => void;
}

const LoginForm = ({ onSwitchToRegister }: LoginFormProps) => {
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

                <InputField
                    type="email"
                    placeholder="Email"
                />

                <InputField
                    isPassword
                    placeholder="Password"
                />

                <Button className="mt-2">
                    Continue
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
