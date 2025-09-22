import React, { useState } from 'react';
import { uploadData } from 'aws-amplify/storage';
import { generateClient } from 'aws-amplify/data';
import { Button, Flex, Text } from '@aws-amplify/ui-react';

const client = generateClient<Schema>();

export default function PhotoUploader() {
  const [status, setStatus] = useState<string>('Ready');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setStatus(`File selected: ${file.name}`);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first.');
      return;
    }

    setStatus('Uploading...');
    setError(null);
    const uniqueFileName = `${Date.now()}-${selectedFile.name}`;

    try {
      // 1. Upload the file
      const result = await uploadData({
        key: uniqueFileName,
        data: selectedFile,
        options: { accessLevel: 'private' },
      }).result;

      setStatus('Upload complete. Starting analysis...');

      // 2. After upload, call the new API to start processing
      const { errors } = await client.mutations.startProcessing({
        fileName: result.key
      });

      if (errors) throw new Error(errors.map(e => e.message).join('\n'));

      setStatus(`Analysis complete for ${result.key}`);
      setSelectedFile(null);

    } catch (uploadError: any) {
      setError(`Operation failed: ${uploadError.message}`);
      setStatus('Operation failed');
    }
  };

  return (
    <Flex direction="column" gap="1rem" alignItems="center" className="p-6 border rounded-lg bg-white w-full max-w-md">
        <Text fontSize="1.5rem" fontWeight="bold">Upload a New Photo</Text>
        <input type="file" accept="image/png, image/jpeg, image/gif" onChange={handleFileChange} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"/>
        {selectedFile && (
            <Button onClick={handleUpload} variation="primary" disabled={status.includes('...')}>
            {status.includes('...') ? status : 'Upload & Analyze'}
            </Button>
        )}
        {status && <Text>{status}</Text>}
        {error && <Text color="red.600">{error}</Text>}
    </Flex>
  );
}