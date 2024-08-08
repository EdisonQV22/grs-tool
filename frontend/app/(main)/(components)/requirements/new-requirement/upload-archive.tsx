import React, { useState } from 'react';

interface FileUploadProps {
    onFileChange: (file: File | null) => void;
}

const CustomFileUpload: React.FC<FileUploadProps> = ({ onFileChange }) => {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0] || null;
        setFile(selectedFile);
        onFileChange(selectedFile);
    };

    const handleRemoveFile = () => {
        setFile(null);
        onFileChange(null);
    };

    return (
        <div>
            <input className='custom-file-upload p-button'
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                style={{ 
                    display: 'block',
                    fontFamily: 'Arial',
                    width: '70%',
                    backgroundColor: 'var(--bluegray-600)',
                    border: 'none'
                 }}
            />
        </div>
    );
};

export default CustomFileUpload;