import React, { useState } from 'react';
import { Card, Button, Badge, FileUpload, DocumentGallery, UploadedFile } from '../ui';

interface ApplicationStep {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  isActive: boolean;
}

interface PersonalInfo {
  firstName?: string;
  lastName?: string;
  studentId?: string;
  phoneNumber?: string;
  emergencyContact?: string;
}

interface Preferences {
  roomType?: string;
}

interface ApplicationData {
  personalInfo: PersonalInfo;
  preferences: Preferences;
  roommates: Record<string, any>;
  documents: UploadedFile[];
}

interface ApplicationWizardProps {
  onComplete: (applicationData: ApplicationData) => void;
  onCancel: () => void;
}

export const ApplicationWizard: React.FC<ApplicationWizardProps> = ({
  onComplete,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    personalInfo: {},
    preferences: {},
    roommates: {},
    documents: [],
  });

  const steps: ApplicationStep[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      description: 'Basic student information and contact details',
      isCompleted: currentStep > 0,
      isActive: currentStep === 0,
    },
    {
      id: 'preferences',
      title: 'Housing Preferences',
      description: 'Room type, building, and lifestyle preferences',
      isCompleted: currentStep > 1,
      isActive: currentStep === 1,
    },
    {
      id: 'roommates',
      title: 'Roommate Requests',
      description: 'Requested roommates and compatibility preferences',
      isCompleted: currentStep > 2,
      isActive: currentStep === 2,
    },
    {
      id: 'documents',
      title: 'Documents & Review',
      description: 'Upload required documents and review application',
      isCompleted: currentStep > 3,
      isActive: currentStep === 3,
    },
  ];

  const validateStep = (stepIndex: number): boolean => {
    switch (stepIndex) {
      case 0: // Personal Info
        const personalInfo = applicationData.personalInfo;
        return !!(personalInfo?.firstName && personalInfo?.lastName && personalInfo?.studentId && personalInfo?.phoneNumber && personalInfo?.emergencyContact);
      case 1: // Preferences
        const preferences = applicationData.preferences;
        return !!(preferences?.roomType);
      case 2: // Roommates (optional step)
        return true;
      case 3: // Documents
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      if (validateStep(currentStep)) {
        setCurrentStep(currentStep + 1);
      } else {
        alert('Please complete all required fields before proceeding.');
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  const updateApplicationData = (stepData: any) => {
    setApplicationData(prev => ({
      ...prev,
      ...stepData,
    }));
  };

  const handleSubmit = () => {
    onComplete(applicationData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Header */}
      <Card className="mb-6">
        <Card.Body>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Housing Application</h1>
              <p className="text-gray-600">Complete your housing application for Fall 2024</p>
            </div>
            <Badge variant="info">Step {currentStep + 1} of {steps.length}</Badge>
          </div>

          {/* Step Progress */}
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className="flex items-center cursor-pointer"
                onClick={() => handleStepClick(index)}
              >
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors
                  ${step.isCompleted
                    ? 'bg-success text-white'
                    : step.isActive
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-600'
                  }
                `}>
                  {step.isCompleted ? '✓' : index + 1}
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${
                    step.isActive ? 'text-primary' :
                    step.isCompleted ? 'text-success' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-4 ${
                    step.isCompleted ? 'bg-success' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>

      {/* Step Content */}
      <Card>
        <Card.Body>
          {currentStep === 0 && (
            <PersonalInfoStep
              data={applicationData.personalInfo}
              onUpdate={(data) => updateApplicationData({ personalInfo: data })}
            />
          )}
          {currentStep === 1 && (
            <PreferencesStep
              data={applicationData.preferences}
              onUpdate={(data) => updateApplicationData({ preferences: data })}
            />
          )}
          {currentStep === 2 && (
            <RoommatesStep
              data={applicationData.roommates}
              onUpdate={(data) => updateApplicationData({ roommates: data })}
            />
          )}
          {currentStep === 3 && (
            <DocumentsStep
              data={applicationData.documents}
              onUpdate={(data) => updateApplicationData({ documents: data })}
              applicationData={applicationData}
            />
          )}
        </Card.Body>

        <Card.Footer>
          <div className="flex justify-between">
            <div className="space-x-3">
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              {currentStep > 0 && (
                <Button variant="outline" onClick={prevStep}>
                  Previous
                </Button>
              )}
            </div>

            <div>
              {currentStep < steps.length - 1 ? (
                <Button onClick={nextStep}>
                  Next Step
                </Button>
              ) : (
                <Button onClick={handleSubmit}>
                  Submit Application
                </Button>
              )}
            </div>
          </div>
        </Card.Footer>
      </Card>
    </div>
  );
};

// Individual step components
const PersonalInfoStep: React.FC<{ data: any; onUpdate: (data: any) => void }> = ({ data, onUpdate }) => {
  const handleChange = (field: string, value: string) => {
    onUpdate({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Personal Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
          <input
            className="input"
            placeholder="Enter first name"
            value={data.firstName || ''}
            onChange={(e) => handleChange('firstName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
          <input
            className="input"
            placeholder="Enter last name"
            value={data.lastName || ''}
            onChange={(e) => handleChange('lastName', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student ID *</label>
          <input
            className="input"
            placeholder="B000000000"
            value={data.studentId || ''}
            onChange={(e) => handleChange('studentId', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
          <input
            className="input"
            placeholder="(607) 777-7777"
            value={data.phoneNumber || ''}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact *</label>
          <input
            className="input"
            placeholder="Name and phone number"
            value={data.emergencyContact || ''}
            onChange={(e) => handleChange('emergencyContact', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

const PreferencesStep: React.FC<{ data: any; onUpdate: (data: any) => void }> = ({ data, onUpdate }) => {
  const handleRoomTypeChange = (roomType: string) => {
    onUpdate({ ...data, roomType });
  };

  const handleBuildingChange = (building: string) => {
    const currentBuildings = data.buildings || [];
    const updatedBuildings = currentBuildings.includes(building)
      ? currentBuildings.filter((b: string) => b !== building)
      : [...currentBuildings, building];
    onUpdate({ ...data, buildings: updatedBuildings });
  };

  const handleAccommodationsChange = (accommodations: string) => {
    onUpdate({ ...data, accommodations });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Housing Preferences</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Room Type *</label>
          <div className="grid grid-cols-2 gap-4">
            {['Single', 'Double', 'Triple', 'Suite'].map(type => (
              <label key={type} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="roomType"
                  className="text-primary"
                  checked={data.roomType === type}
                  onChange={() => handleRoomTypeChange(type)}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Buildings</label>
          <div className="space-y-2">
            {['Hinman Hall', 'College-in-the-Woods', 'Mountainview College', 'Susquehanna Community'].map(building => (
              <label key={building} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  className="text-primary"
                  checked={(data.buildings || []).includes(building)}
                  onChange={() => handleBuildingChange(building)}
                />
                <span>{building}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Special Accommodations</label>
          <textarea
            className="input"
            rows={3}
            placeholder="Describe any accessibility needs or special accommodations"
            value={data.accommodations || ''}
            onChange={(e) => handleAccommodationsChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

const RoommatesStep: React.FC<{ data: any; onUpdate: (data: any) => void }> = ({ data, onUpdate }) => {
  const handleChange = (field: string, value: string) => {
    onUpdate({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Roommate Requests</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Requested Roommate Email</label>
          <input
            className="input"
            placeholder="roommate@binghamton.edu"
            value={data.roommateEmail || ''}
            onChange={(e) => handleChange('roommateEmail', e.target.value)}
          />
          <p className="text-sm text-gray-500 mt-1">Must be a valid Binghamton email address</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Lifestyle Preferences</label>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Study Habits</label>
              <select
                className="input"
                value={data.studyHabits || ''}
                onChange={(e) => handleChange('studyHabits', e.target.value)}
              >
                <option value="">Select preference</option>
                <option value="early-bird">Early Bird (study in morning)</option>
                <option value="night-owl">Night Owl (study late)</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Cleanliness Level</label>
              <select
                className="input"
                value={data.cleanliness || ''}
                onChange={(e) => handleChange('cleanliness', e.target.value)}
              >
                <option value="">Select preference</option>
                <option value="very-clean">Very Clean</option>
                <option value="moderate">Moderately Clean</option>
                <option value="relaxed">Relaxed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Social Level</label>
              <select
                className="input"
                value={data.socialLevel || ''}
                onChange={(e) => handleChange('socialLevel', e.target.value)}
              >
                <option value="">Select preference</option>
                <option value="very-social">Very Social</option>
                <option value="moderate">Moderately Social</option>
                <option value="quiet">Quiet/Private</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DocumentsStep: React.FC<{ data: any; onUpdate: (data: any) => void; applicationData: ApplicationData }> = ({ data, onUpdate, applicationData }) => {
  const handleFilesUploaded = (files: UploadedFile[]) => {
    onUpdate({
      ...data,
      documentsUploaded: files.length > 0,
      uploadedFiles: files
    });
  };

  const removeFile = (fileId: string) => {
    const updatedFiles = (data.uploadedFiles || []).filter((f: UploadedFile) => f.id !== fileId);
    onUpdate({
      ...data,
      documentsUploaded: updatedFiles.length > 0,
      uploadedFiles: updatedFiles
    });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Documents & Review</h3>

      <div className="space-y-6">
        <FileUpload
          onFilesUploaded={handleFilesUploaded}
          acceptedTypes={['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png']}
          maxFileSize={10 * 1024 * 1024} // 10MB
          maxFiles={5}
          label="Upload Required Documents"
          description="Upload student ID, health forms, housing contract, or any required documentation"
          existingFiles={data.uploadedFiles || []}
        />

        {(data.uploadedFiles && data.uploadedFiles.length > 0) && (
          <DocumentGallery
            files={data.uploadedFiles}
            onRemoveFile={removeFile}
            title="Uploaded Documents"
          />
        )}
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium text-gray-900 mb-3">Application Summary</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Student Name:</span>
            <span>{applicationData.personalInfo?.firstName} {applicationData.personalInfo?.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Student ID:</span>
            <span>{applicationData.personalInfo?.studentId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Room Type:</span>
            <span>{applicationData.preferences?.roomType || 'Not selected'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Academic Year:</span>
            <span>2024-2025</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Semester:</span>
            <span>Fall 2024</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Status:</span>
            <Badge variant="warning" size="sm">Draft</Badge>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="text-blue-400 mr-3">ℹ️</div>
          <div>
            <h4 className="text-sm font-medium text-blue-800">Before You Submit</h4>
            <ul className="text-sm text-blue-700 mt-2 space-y-1">
              <li>• Review all information for accuracy</li>
              <li>• Ensure all required documents are uploaded</li>
              <li>• Housing assignments are made based on availability</li>
              <li>• You will be notified via email once your application is reviewed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};