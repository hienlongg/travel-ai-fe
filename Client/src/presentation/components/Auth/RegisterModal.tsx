import RegisterForm from './RegisterForm';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void; // Back to Login
}

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin }: RegisterModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex 
                    items-center justify-center 
                    bg-black/40 backdrop-blur-sm p-4">
      {/* Modal Container */}
      <div className="relative w-full max-w-[480px] 
                      bg-white rounded-3xl shadow-2xl 
                      p-8 md:p-10 animate-fade-in-up">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 left-6 p-1 
                     text-gray-500 hover:text-black 
                     transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" 
               fill="none" 
               viewBox="0 0 24 24" 
               strokeWidth={2.5} 
               stroke="currentColor" 
               className="w-6 h-6">
            <path strokeLinecap="round" 
                  strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <RegisterForm onSwitchToLogin={onSwitchToLogin} />

      </div>
    </div>
  );
};

export default RegisterModal;