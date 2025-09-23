import React, { useState, useRef } from 'react';
import { Card, Button, Badge, Modal } from '../ui';
import { useAuth } from '../../contexts/AuthContext';

interface FormField {
  id: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'file';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // For select, radio
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    min?: number;
    max?: number;
  };
  description?: string;
  order: number;
}

interface FormTemplate {
  id: string;
  name: string;
  description: string;
  category: 'housing' | 'maintenance' | 'general' | 'feedback';
  fields: FormField[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  submissions: number;
}

const defaultFormTemplates: FormTemplate[] = [
  {
    id: 'housing-application',
    name: 'Housing Application Form',
    description: 'Standard housing application for incoming students',
    category: 'housing',
    fields: [
      {
        id: 'student-info',
        type: 'text',
        label: 'Full Name',
        required: true,
        order: 1
      },
      {
        id: 'email',
        type: 'email',
        label: 'Email Address',
        required: true,
        order: 2
      },
      {
        id: 'room-type',
        type: 'select',
        label: 'Preferred Room Type',
        required: true,
        options: ['Single', 'Double', 'Triple', 'Suite'],
        order: 3
      },
      {
        id: 'building-preference',
        type: 'checkbox',
        label: 'Building Preferences',
        required: false,
        options: ['Hinman Hall', 'College-in-the-Woods', 'Mountainview College', 'Susquehanna Community'],
        order: 4
      }
    ],
    isActive: true,
    createdAt: '2024-08-01T00:00:00Z',
    updatedAt: '2024-09-15T10:30:00Z',
    createdBy: 'Housing Admin',
    submissions: 147
  },
  {
    id: 'maintenance-request',
    name: 'Maintenance Request Form',
    description: 'Form for students to submit maintenance requests',
    category: 'maintenance',
    fields: [
      {
        id: 'issue-type',
        type: 'select',
        label: 'Issue Type',
        required: true,
        options: ['Plumbing', 'Electrical', 'HVAC', 'Carpentry', 'Cleaning', 'Other'],
        order: 1
      },
      {
        id: 'description',
        type: 'textarea',
        label: 'Issue Description',
        required: true,
        placeholder: 'Please describe the issue in detail...',
        validation: { minLength: 10, maxLength: 500 },
        order: 2
      },
      {
        id: 'urgency',
        type: 'radio',
        label: 'Urgency Level',
        required: true,
        options: ['Low', 'Medium', 'High', 'Emergency'],
        order: 3
      }
    ],
    isActive: true,
    createdAt: '2024-08-15T00:00:00Z',
    updatedAt: '2024-09-10T14:20:00Z',
    createdBy: 'Maintenance Team',
    submissions: 89
  }
];

const fieldTypes = [
  { type: 'text', name: 'Text Input', icon: '📝', description: 'Single line text input' },
  { type: 'email', name: 'Email', icon: '📧', description: 'Email address input with validation' },
  { type: 'number', name: 'Number', icon: '🔢', description: 'Numeric input' },
  { type: 'textarea', name: 'Text Area', icon: '📄', description: 'Multi-line text input' },
  { type: 'select', name: 'Dropdown', icon: '🔽', description: 'Single selection dropdown' },
  { type: 'checkbox', name: 'Checkboxes', icon: '☑️', description: 'Multiple selection checkboxes' },
  { type: 'radio', name: 'Radio Buttons', icon: '🔘', description: 'Single selection radio buttons' },
  { type: 'date', name: 'Date Picker', icon: '📅', description: 'Date selection input' },
  { type: 'file', name: 'File Upload', icon: '📎', description: 'File attachment input' }
];

export const FormBuilder: React.FC = () => {
  const { user } = useAuth();
  const [forms, setForms] = useState<FormTemplate[]>(defaultFormTemplates);
  const [selectedForm, setSelectedForm] = useState<FormTemplate | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [draggedField, setDraggedField] = useState<FormField | null>(null);

  // Form builder state
  const [builderForm, setBuilderForm] = useState<Omit<FormTemplate, 'id' | 'createdAt' | 'updatedAt' | 'createdBy' | 'submissions'>>({
    name: '',
    description: '',
    category: 'general',
    fields: [],
    isActive: true
  });

  // Field editor state
  const [editingField, setEditingField] = useState<FormField | null>(null);
  const [fieldEditor, setFieldEditor] = useState<Partial<FormField>>({});

  const dragRef = useRef<HTMLDivElement>(null);

  if (user?.role !== 'admin' && user?.role !== 'staff') {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Form Builder
          </h2>
          <p className="text-gray-600">
            Form builder access is restricted to administrators and staff.
          </p>
        </div>
      </div>
    );
  }

  const handleDragStart = (field: FormField) => {
    setDraggedField(field);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (!draggedField) return;

    const newFields = [...builderForm.fields];
    const dragIndex = newFields.findIndex(f => f.id === draggedField.id);

    if (dragIndex !== -1) {
      // Reordering existing field
      const [removed] = newFields.splice(dragIndex, 1);
      newFields.splice(dropIndex, 0, removed);

      // Update order
      newFields.forEach((field, index) => {
        field.order = index + 1;
      });
    }

    setBuilderForm(prev => ({ ...prev, fields: newFields }));
    setDraggedField(null);
  };

  const addField = (fieldType: FormField['type']) => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type: fieldType,
      label: `New ${fieldType} field`,
      required: false,
      order: builderForm.fields.length + 1,
      options: ['select', 'checkbox', 'radio'].includes(fieldType) ? ['Option 1', 'Option 2'] : undefined
    };

    setBuilderForm(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
  };

  const removeField = (fieldId: string) => {
    setBuilderForm(prev => ({
      ...prev,
      fields: prev.fields.filter(f => f.id !== fieldId).map((field, index) => ({
        ...field,
        order: index + 1
      }))
    }));
  };

  const openFieldEditor = (field: FormField) => {
    setEditingField(field);
    setFieldEditor({ ...field });
  };

  const saveFieldChanges = () => {
    if (!editingField || !fieldEditor.label) return;

    const updatedField: FormField = {
      ...editingField,
      ...fieldEditor,
      label: fieldEditor.label,
      required: fieldEditor.required || false
    };

    setBuilderForm(prev => ({
      ...prev,
      fields: prev.fields.map(f => f.id === editingField.id ? updatedField : f)
    }));

    setEditingField(null);
    setFieldEditor({});
  };

  const saveForm = () => {
    if (!builderForm.name || builderForm.fields.length === 0) {
      alert('Please provide a form name and add at least one field.');
      return;
    }

    const newForm: FormTemplate = {
      ...builderForm,
      id: `form-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: `${user?.firstName} ${user?.lastName}`,
      submissions: 0
    };

    setForms(prev => [newForm, ...prev]);
    setIsBuilderOpen(false);
    setBuilderForm({
      name: '',
      description: '',
      category: 'general',
      fields: [],
      isActive: true
    });

    alert('Form saved successfully!');
  };

  const duplicateForm = (form: FormTemplate) => {
    const duplicatedForm: FormTemplate = {
      ...form,
      id: `form-${Date.now()}`,
      name: `${form.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: `${user?.firstName} ${user?.lastName}`,
      submissions: 0
    };

    setForms(prev => [duplicatedForm, ...prev]);
    alert('Form duplicated successfully!');
  };

  const toggleFormStatus = (formId: string) => {
    setForms(prev => prev.map(form =>
      form.id === formId
        ? { ...form, isActive: !form.isActive, updatedAt: new Date().toISOString() }
        : form
    ));
  };

  const renderFormField = (field: FormField, forPreview: boolean = false) => {
    const baseClasses = forPreview
      ? "w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
      : "input";

    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            className={baseClasses}
            required={field.required}
            disabled={!forPreview}
          />
        );

      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            className={`${baseClasses} h-24 resize-none`}
            required={field.required}
            disabled={!forPreview}
          />
        );

      case 'select':
        return (
          <select className={baseClasses} required={field.required} disabled={!forPreview}>
            <option value="">Choose an option...</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                  disabled={!forPreview}
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name={field.id}
                  className="border-gray-300 text-primary focus:ring-primary"
                  disabled={!forPreview}
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'date':
        return (
          <input
            type="date"
            className={baseClasses}
            required={field.required}
            disabled={!forPreview}
          />
        );

      case 'file':
        return (
          <input
            type="file"
            className={baseClasses}
            required={field.required}
            disabled={!forPreview}
          />
        );

      default:
        return <div>Unsupported field type</div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Form Builder</h1>
          <p className="text-gray-600">Create and manage custom forms for your housing system</p>
        </div>
        <Button
          variant="primary"
          onClick={() => setIsBuilderOpen(true)}
        >
          ➕ Create New Form
        </Button>
      </div>

      {/* Forms List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map((form) => (
          <Card key={form.id} className="hover:shadow-lg transition-shadow">
            <Card.Header className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{form.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{form.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={form.isActive ? 'success' : 'secondary'}>
                    {form.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  <Badge variant="outline">
                    {form.category}
                  </Badge>
                </div>
              </div>
            </Card.Header>

            <Card.Body className="p-4 pt-0">
              <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{form.fields.length} fields</span>
                  <span>{form.submissions} submissions</span>
                </div>

                <div className="text-xs text-gray-500">
                  Created by {form.createdBy} • {new Date(form.createdAt).toLocaleDateString()}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedForm(form);
                      setIsPreviewOpen(true);
                    }}
                  >
                    👁️ Preview
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => duplicateForm(form)}
                  >
                    📋 Duplicate
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleFormStatus(form.id)}
                    className={form.isActive ? 'text-red-600' : 'text-green-600'}
                  >
                    {form.isActive ? '⏸️ Deactivate' : '▶️ Activate'}
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Form Builder Modal */}
      {isBuilderOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-7xl max-h-screen overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Form Builder</h2>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedForm({
                        ...builderForm,
                        id: 'preview',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        createdBy: user?.firstName + ' ' + user?.lastName || 'User',
                        submissions: 0
                      });
                      setIsPreviewOpen(true);
                    }}
                    disabled={builderForm.fields.length === 0}
                  >
                    👁️ Preview
                  </Button>
                  <Button variant="primary" onClick={saveForm}>
                    💾 Save Form
                  </Button>
                  <Button variant="ghost" onClick={() => setIsBuilderOpen(false)}>
                    ✕ Close
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex">
              {/* Form Settings */}
              <div className="w-1/4 p-6 border-r border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Form Settings</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Form Name</label>
                    <input
                      type="text"
                      value={builderForm.name}
                      onChange={(e) => setBuilderForm(prev => ({ ...prev, name: e.target.value }))}
                      className="input w-full"
                      placeholder="Enter form name..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={builderForm.description}
                      onChange={(e) => setBuilderForm(prev => ({ ...prev, description: e.target.value }))}
                      className="input w-full h-20 resize-none"
                      placeholder="Describe this form..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={builderForm.category}
                      onChange={(e) => setBuilderForm(prev => ({ ...prev, category: e.target.value as any }))}
                      className="input w-full"
                    >
                      <option value="general">General</option>
                      <option value="housing">Housing</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 mb-4 mt-8">Field Types</h3>
                <div className="space-y-2">
                  {fieldTypes.map((fieldType) => (
                    <Button
                      key={fieldType.type}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-left"
                      onClick={() => addField(fieldType.type as FormField['type'])}
                      title={fieldType.description}
                    >
                      <span className="mr-2">{fieldType.icon}</span>
                      {fieldType.name}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Form Canvas */}
              <div className="flex-1 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Form Fields</h3>

                {builderForm.fields.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <div className="text-6xl mb-4">📝</div>
                    <p>No fields added yet</p>
                    <p className="text-sm">Add fields from the left panel to start building your form</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {builderForm.fields
                      .sort((a, b) => a.order - b.order)
                      .map((field, index) => (
                        <div
                          key={field.id}
                          className="border border-gray-200 rounded-lg p-4 hover:border-primary/50 transition-colors"
                          draggable
                          onDragStart={() => handleDragStart(field)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, index)}
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg">{fieldTypes.find(ft => ft.type === field.type)?.icon}</span>
                              <div>
                                <div className="font-medium text-gray-900">
                                  {field.label}
                                  {field.required && <span className="text-red-500 ml-1">*</span>}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {fieldTypes.find(ft => ft.type === field.type)?.name}
                                </div>
                              </div>
                            </div>
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openFieldEditor(field)}
                                className="text-xs"
                              >
                                ✏️ Edit
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeField(field.id)}
                                className="text-xs text-red-600"
                              >
                                🗑️ Delete
                              </Button>
                            </div>
                          </div>

                          <div className="pointer-events-none">
                            {renderFormField(field)}
                          </div>

                          {field.description && (
                            <p className="text-xs text-gray-500 mt-2">{field.description}</p>
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Field Editor Modal */}
      {editingField && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Edit Field</h3>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field Label</label>
                <input
                  type="text"
                  value={fieldEditor.label || ''}
                  onChange={(e) => setFieldEditor(prev => ({ ...prev, label: e.target.value }))}
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Placeholder Text</label>
                <input
                  type="text"
                  value={fieldEditor.placeholder || ''}
                  onChange={(e) => setFieldEditor(prev => ({ ...prev, placeholder: e.target.value }))}
                  className="input w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={fieldEditor.description || ''}
                  onChange={(e) => setFieldEditor(prev => ({ ...prev, description: e.target.value }))}
                  className="input w-full h-20 resize-none"
                  placeholder="Optional help text for users..."
                />
              </div>

              {['select', 'checkbox', 'radio'].includes(editingField.type) && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Options</label>
                  <textarea
                    value={fieldEditor.options?.join('\n') || ''}
                    onChange={(e) => setFieldEditor(prev => ({
                      ...prev,
                      options: e.target.value.split('\n').filter(opt => opt.trim())
                    }))}
                    className="input w-full h-24 resize-none"
                    placeholder="Enter each option on a new line..."
                  />
                </div>
              )}

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={fieldEditor.required || false}
                  onChange={(e) => setFieldEditor(prev => ({ ...prev, required: e.target.checked }))}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label className="text-sm text-gray-700">Required field</label>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setEditingField(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={saveFieldChanges}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Form Preview Modal */}
      {isPreviewOpen && selectedForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedForm.name}</h2>
                  <p className="text-gray-600">{selectedForm.description}</p>
                </div>
                <Button variant="ghost" onClick={() => setIsPreviewOpen(false)}>
                  ✕ Close
                </Button>
              </div>
            </div>

            <div className="p-6">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {selectedForm.fields
                  .sort((a, b) => a.order - b.order)
                  .map((field) => (
                    <div key={field.id}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      {renderFormField(field, true)}
                      {field.description && (
                        <p className="text-xs text-gray-500 mt-1">{field.description}</p>
                      )}
                    </div>
                  ))}

                <div className="pt-4 border-t border-gray-200">
                  <Button variant="primary" className="w-full" disabled>
                    Submit Form (Preview Mode)
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};