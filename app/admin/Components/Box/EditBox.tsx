import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Switch,
  FormControlLabel,
  useMediaQuery,
  useTheme as useMuiTheme
} from '@mui/material';
import { Close as CloseIcon, CloudUpload as CloudUploadIcon } from '@mui/icons-material';

interface EditBoxProps {
  theme: any;
  open: boolean;
  onClose: () => void;
  record: any | null;
  onSave: (updatedRecord: any) => void;
  onAdd: (newRecord: any) => void;
  fieldsConfig: { [key: string]: { type: string; multiline?: boolean } };
}

const EditBox: React.FC<EditBoxProps> = ({
  open,
  onClose,
  record,
  onSave,
  onAdd,
  fieldsConfig,
  theme,
}) => {
  const [editedRecord, setEditedRecord] = useState<any>(record || {});
  const [isEditMode, setIsEditMode] = useState(true);
  const [dragActive, setDragActive] = useState<string | null>(null);

  // Responsive breakpoints
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

  const isDark = theme.text === '#FFFFFF';
  const inputBg = isDark ? '#262626' : '#f9fafb';
  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  useEffect(() => {
    if (record) {
      setEditedRecord(record);
      setIsEditMode(true);
    } else {
      setEditedRecord({});
      setIsEditMode(false);
    }
  }, [record]);

  const handleFieldChange = (fieldName: keyof any, value: any) => {
    const normalizedValue = fieldsConfig[fieldName as any].type === 'checkbox' ? (value ? 1 : 0) : value;
    setEditedRecord((prevRecord: any) => ({ ...prevRecord, [fieldName]: normalizedValue }));
  };

  // --- Image Upload Logic ---
  const handleImageUpload = (fieldName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(fieldName, Array.from(e.target.files));
    }
  };

  const handleDragEnter = (e: React.DragEvent, fieldName: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(fieldName);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);
  };

  const handleDragOver = (e: React.DragEvent, fieldName: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(fieldName);
  };

  const handleDrop = (e: React.DragEvent, fieldName: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(fieldName, Array.from(e.dataTransfer.files));
    }
  };

  const processFiles = (fieldName: string, newFiles: File[]) => {
    const currentFiles = Array.isArray(editedRecord[fieldName]) ? editedRecord[fieldName] : [];
    setEditedRecord((prev: any) => ({
      ...prev,
      [fieldName]: [...currentFiles, ...newFiles],
    }));
  };

  const handleRemoveImage = (fieldName: string, indexToRemove: number) => {
    const currentFiles = Array.isArray(editedRecord[fieldName]) ? editedRecord[fieldName] : [];
    setEditedRecord({
      ...editedRecord,
      [fieldName]: currentFiles.filter((_: any, index: number) => index !== indexToRemove),
    });
  };

  const getPreviewUrl = (fileOrUrl: File | string) => {
    if (fileOrUrl instanceof File) {
      return URL.createObjectURL(fileOrUrl);
    }
    return fileOrUrl;
  };
  // ------------------------------------

  const handleSave = () => {
    onSave(editedRecord);
    onClose();
  };

  const handleAdd = () => {
    onAdd(editedRecord);
    onClose();
  };

  const capitalizeFirstLetter = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      fullScreen={isMobile} // FIX: Forces the dialog to be full-screen on mobile!
      PaperProps={{
        style: {
          background: theme.primary,
          color: theme.text,
          borderRadius: isMobile ? '0px' : '16px', // Remove border radius if full screen
          margin: isMobile ? '0px' : '16px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }
      }}
    >
      {/* Header */}
      <DialogTitle className="flex items-center justify-between border-b px-4 py-3 sm:px-6 sm:py-4" style={{ borderColor }}>
        <span className="text-lg font-semibold tracking-tight sm:text-xl">
          {record ? 'Edit Record' : 'Add New Record'}
        </span>
        <IconButton
          onClick={onClose}
          style={{ color: theme.text }}
          className="transition-colors hover:bg-black/5 dark:hover:bg-white/5"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Form Content */}
      <DialogContent className="custom-scrollbar px-4 py-6 sm:p-6">
        <div className="flex flex-col gap-4 sm:gap-5">
          {Object.entries(fieldsConfig).map(([fieldName, fieldProps]) => {
            if (fieldProps.type === 'hidden') return null;

            // Checkbox Field
            if (fieldProps.type === 'checkbox') {
              return (
                <div key={fieldName} className="flex items-center rounded-lg border p-3" style={{ borderColor, background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={editedRecord ? ((editedRecord as any)[fieldName] == 1 ? true : false) : false}
                        onChange={(e) => handleFieldChange(fieldName as keyof any, e.target.checked)}
                        color="primary"
                      />
                    }
                    label={<span className="text-sm font-medium">{capitalizeFirstLetter(fieldName)}</span>}
                    className="m-0 w-full"
                  />
                </div>
              );
            }

            // Image Upload Field with Drag & Drop
            if (fieldProps.type === 'image') {
              const currentImages: Array<File | string> = Array.isArray(editedRecord[fieldName])
                ? editedRecord[fieldName]
                : [];
              const isDragging = dragActive === fieldName;
              
              return (
                <div key={fieldName} className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-90">
                    {capitalizeFirstLetter(fieldName)} (Multiple Images)
                  </label>
                  
                  {/* Upload Dropzone Area */}
                  <div 
                    className={`group relative flex cursor-pointer flex-col items-center justify-center text-center rounded-xl border-2 border-dashed p-4 sm:p-6 transition-all ${isDragging ? 'border-blue-500 bg-blue-500/10' : 'hover:border-blue-500'}`}
                    style={{ 
                      borderColor: isDragging ? '#3b82f6' : borderColor, 
                      background: isDragging ? 'rgba(59, 130, 246, 0.1)' : inputBg 
                    }}
                    onDragEnter={(e) => handleDragEnter(e, fieldName)}
                    onDragLeave={handleDragLeave}
                    onDragOver={(e) => handleDragOver(e, fieldName)}
                    onDrop={(e) => handleDrop(e, fieldName)}
                    onClick={() => document.getElementById(`file-upload-${fieldName}`)?.click()}
                  >
                    <CloudUploadIcon 
                      className={`mb-2 transition-all ${isDragging ? 'text-blue-500 opacity-100 scale-110' : 'text-blue-500 opacity-80 group-hover:opacity-100'}`} 
                      style={{ fontSize: '32px' }} 
                    />
                    <span className="text-sm font-medium opacity-80">
                      {isDragging ? 'Drop images here' : 'Click or drag & drop to upload'}
                    </span>
                    <span className="mt-1 text-xs opacity-60">PNG, JPG, GIF up to 5MB</span>
                    <input 
                      id={`file-upload-${fieldName}`}
                      type="file" 
                      multiple 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => handleImageUpload(fieldName, e)} 
                    />
                  </div>

                  {/* Image Previews */}
                  {currentImages.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2 sm:gap-3">
                      {currentImages.map((file: File | string, index: number) => (
                        <div key={index} className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-lg border shadow-sm" style={{ borderColor }}>
                          <img 
                            src={getPreviewUrl(file)} 
                            alt={`Preview ${index}`} 
                            className="h-full w-full object-cover"
                          />
                          <button
                            onClick={() => handleRemoveImage(fieldName, index)}
                            className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-red-500"
                            title="Remove image"
                          >
                            <CloseIcon style={{ fontSize: '12px' }} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            if (fieldProps.type === 'password') {
              return (
                <div key={fieldName} className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold opacity-90">
                    {capitalizeFirstLetter(fieldName)}
                  </label>
                  <input
                    type="password"
                    className="w-full rounded-lg border p-3 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                    style={{
                      background: inputBg,
                      color: theme.text,
                      borderColor: borderColor,
                    }}
                    placeholder={`Enter ${fieldName}...`}
                    value={editedRecord ? (editedRecord as any)[fieldName] || '' : ''}
                    onChange={(e) => handleFieldChange(fieldName as keyof any, e.target.value)}
                  />
                </div>
              );
            }

            // Standard Text Field
            return (
              <div key={fieldName} className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold opacity-90">
                  {capitalizeFirstLetter(fieldName)}
                </label>
                <textarea
                  className="w-full rounded-lg border p-3 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/50"
                  style={{
                    background: inputBg,
                    color: theme.text,
                    borderColor: borderColor,
                    minHeight: fieldProps.multiline ? '100px' : '44px',
                    resize: 'vertical',
                  }}
                  placeholder={`Enter ${fieldName}...`}
                  value={editedRecord ? (editedRecord as any)[fieldName] || '' : ''}
                  onChange={(e) => handleFieldChange(fieldName as keyof any, e.target.value)}
                />
              </div>
            );
          })}
        </div>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions className="flex flex-col gap-2 border-t px-4 py-3 sm:flex-row sm:gap-0 sm:px-6 sm:py-4" style={{ borderColor }}>
        <button 
          onClick={onClose} 
          className="w-full rounded-lg px-5 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/5 sm:w-auto"
          style={{ color: theme.text }}
        >
          Cancel
        </button>
        <button 
          onClick={isEditMode ? handleSave : handleAdd} 
          className="w-full rounded-lg bg-blue-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90 sm:w-auto"
        >
          {isEditMode ? 'Save Changes' : 'Create Record'}
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default EditBox;
