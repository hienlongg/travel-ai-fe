import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Common/SideBar';
import ConfigureGuide from '../components/CreatePage/ConfigureGuide';
import ListTemplateEditor from '../components/CreatePage/ListTemplateEditor';
import { createPost } from '../../utils/postApi';
import type { LocationData, PlaceItem } from '../../types/post';

type Step = 'configure' | 'edit';

interface ConfigData {
    title: string;
    location: LocationData;
    template: 'blank' | 'list' | 'itinerary';
}

/**
 * Main Create Page - Multi-step flow for creating travel guides
 * Step 1: Configure (title + location + template)
 * Step 2: Edit content (list template)
 */
export default function CreatePage() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState<Step>('configure');
    const [configData, setConfigData] = useState<ConfigData | null>(null);
    const [isPublishing, setIsPublishing] = useState(false);

    const handleConfigure = (data: ConfigData) => {
        setConfigData(data);
        setCurrentStep('edit');
    };

    const handlePublish = async (data: {
        description: string;
        places: PlaceItem[];
        tags: string[];
    }) => {
        if (!configData) return;

        setIsPublishing(true);

        try {
            // Convert places to content string (JSON format for now)
            // Backend expects a 'content' field - we'll structure it as JSON
            const content = JSON.stringify({
                places: data.places,
            });

            await createPost({
                type: 'guide',
                title: configData.title,
                description: data.description,
                content,
                location: configData.location,
                tags: data.tags,
                isPublished: true,
            });

            // Success! Navigate to inspiration page
            alert('Guide published successfully!');
            navigate('/inspiration');
        } catch (error: any) {
            console.error('Failed to publish guide:', error);

            // Check if it's an auth error
            if (error.message?.includes('401') || error.message?.includes('unauthorized')) {
                alert('You must be logged in to create a guide. Redirecting to login...');
                navigate('/login');
            } else {
                alert(`Failed to publish guide: ${error.message || 'Unknown error'}`);
            }
        } finally {
            setIsPublishing(false);
        }
    };

    if (isPublishing) {
        return (
            <div className="flex h-screen w-full bg-gray-50">
                {/* Sidebar */}
                <div className="shrink-0 h-full relative z-[2000]">
                    <Sidebar />
                </div>

                {/* Loading State */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-gray-300 border-t-black 
                            rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-lg font-medium text-gray-900">
                            Publishing your guide...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
            {/* Sidebar */}
            <div className="shrink-0 h-full relative z-[2000]">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden">
                {currentStep === 'configure' && (
                    <ConfigureGuide
                        initialTitle={configData?.title}
                        initialLocation={configData?.location}
                        initialTemplate={configData?.template}
                        onNext={handleConfigure}
                        onBack={() => navigate('/inspiration')}
                    />
                )}

                {currentStep === 'edit' && configData && (
                    <ListTemplateEditor
                        title={configData.title}
                        location={configData.location}
                        onBack={() => setCurrentStep('configure')}
                        onPublish={handlePublish}
                    />
                )}
            </div>
        </div>
    );
}
