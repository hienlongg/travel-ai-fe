import LoginForm from './LoginForm';

interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToRegister: () => void;
}

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center 
                        bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
            
            {/* Modal Container */}
            <div className="relative w-full max-w-[480px] bg-white 
                            rounded-3xl shadow-2xl p-8 md:p-10 
                            animate-fade-in-up my-auto">

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2 
                               text-gray-400 hover:text-black hover:bg-gray-100
                               rounded-full transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                        className="w-5 h-5">
                        <path strokeLinecap="round"
                            strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <LoginForm
                    onSwitchToRegister={onSwitchToRegister}
                    onSuccess={onClose}
                />

            </div>
        </div>
    );
};

export default LoginModal;