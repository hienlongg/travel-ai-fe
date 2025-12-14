import { useState, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';

interface TagInputProps {
    tags: string[];
    onChange: (tags: string[]) => void;
    placeholder?: string;
    maxTags?: number;
    className?: string;
}

/*
Tag input component with validation
 - Max 10 tags
 - Each tag: 2-30 characters
 - Only alphanumeric, spaces, hyphens, underscores
*/
export default function TagInput({
    tags,
    onChange,
    placeholder = 'Add tags...',
    maxTags = 10,
    className = '',
}: TagInputProps) {
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState<string | null>(null);

    const validateTag = (tag: string): string | null => {
        const trimmed = tag.trim();

        if (trimmed.length < 2) {
            return 'Tag must be at least 2 characters';
        }

        if (trimmed.length > 30) {
            return 'Tag must not exceed 30 characters';
        }

        const validPattern = /^[a-zA-Z0-9\s\-_]+$/;
        if (!validPattern.test(trimmed)) {
            return 'Tag can only contain letters, numbers, spaces, hyphens, and underscores';
        }

        if (tags.includes(trimmed.toLowerCase())) {
            return 'Tag already exists';
        }

        return null;
    };

    const handleAddTag = () => {
        if (!inputValue.trim()) return;

        if (tags.length >= maxTags) {
            setError(`Maximum ${maxTags} tags allowed`);
            return;
        }

        const validationError = validateTag(inputValue);
        if (validationError) {
            setError(validationError);
            return;
        }

        const newTag = inputValue.trim().toLowerCase();
        onChange([...tags, newTag]);
        setInputValue('');
        setError(null);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
        } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
            // Remove last tag when backspace is pressed on empty input
            onChange(tags.slice(0, -1));
        }
    };

    const handleRemoveTag = (indexToRemove: number) => {
        onChange(tags.filter((_, index) => index !== indexToRemove));
        setError(null);
    };

    return (
        <div className={className}>
            <div className="flex flex-wrap gap-2 p-3 border border-gray-300 rounded-lg 
                            focus-within:ring-2 focus-within:ring-blue-500 
                            focus-within:border-transparent transition-all min-h-[52px]">
                {tags.map((tag, index) => (
                    <span
                        key={index}
                        className="inline-flex items-center gap-1 px-3 py-1 
                                   bg-blue-100 text-blue-800 rounded-full text-sm 
                                   font-medium hover:bg-blue-200 transition-colors"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => handleRemoveTag(index)}
                            className="hover:text-blue-900 focus:outline-none"
                            aria-label={`Remove ${tag} tag`}
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </span>
                ))}

                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => {
                        setInputValue(e.target.value);
                        setError(null);
                    }}
                    onKeyDown={handleKeyDown}
                    onBlur={handleAddTag}
                    placeholder={tags.length === 0 ? placeholder : ''}
                    disabled={tags.length >= maxTags}
                    className="flex-1 min-w-[120px] outline-none bg-transparent 
                     placeholder:text-gray-400 disabled:cursor-not-allowed"
                />
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}

            <p className="mt-1 text-xs text-gray-500">
                {tags.length}/{maxTags} tags • Press Enter to add
            </p>
        </div>
    );
}
