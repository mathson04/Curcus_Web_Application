import React, { useEffect, useState } from 'react';
import { Download, FileIcon, Upload, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { addCertificate, getInstructorCertificates, removeCertificate } from '@/dbUtils/userAPIs/profileService';
import { toast } from 'sonner';

const CertificateUpload = () => {
  const [viewfiles, setViewFiles] = useState<InstructorCertificate[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [selectedCertificates, setSelectedCertificates] = useState<number[]>([]);
  const [isRemoving, setIsRemoving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    getCertificates();
  }, [])

  const handleDownload = (attachment: string) => {
    window.location.href = `https://filestoragebucket.blob.core.windows.net/files/${attachment}`
  }

  const getCertificates = async () => {
    setLoading(true)
    const response = await getInstructorCertificates();
    if (response.data.$values) setViewFiles(response.data.$values)
    setLoading(false);
  }

  const handleRemoveCertificates = async () => {
    setIsRemoving(true);
    try {
      const response = await removeCertificate(selectedCertificates);

      if (response.status !== 200) {
        throw new Error('Failed to remove certificates');
      }

      setSelectedCertificates([]);
      toast.success(response.data);
      getCertificates();

    } catch (error) {
      console.error('Error removing certificates:', error);
    } finally {
      setIsRemoving(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
      setMessage(null);
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) {
      setMessage({ text: 'Please select files to upload', type: 'error' });
      return;
    }

    setIsUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      files.forEach(file => {
        formData.append('Files', file);
      });


      const response = await addCertificate(formData);

      if (response.status !== 200) {
        throw new Error(`Error: ${response.status}`);
      }

      setMessage({ text: 'Certificates uploaded successfully!', type: 'success' });
      setFiles([]);
      getCertificates();

      if (e.target instanceof HTMLFormElement) {
        e.target.reset();
      }
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : 'Failed to upload certificates',
        type: 'error'
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prevFiles => [...prevFiles, ...droppedFiles]);
  };

  return (
    <div className="flex flex-col gap-4 p-8">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Instructor Certificates</h2>
        <div className="flex gap-2">
          <Dialog
            open={isAddOpen}
            onOpenChange={setIsAddOpen}
          >
            <DialogTrigger asChild>
              <Button>Add Certificates</Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add Certificates</DialogTitle>
                <DialogDescription>
                  Add your certificates here. Click upload button to save progress.
                </DialogDescription>
              </DialogHeader>
              <div className="w-full max-w-md mx-auto p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                    <label className="cursor-pointer block">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-600">
                        Click to upload certificates or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, JPG, PNG files are supported
                      </p>
                    </label>
                  </div>

                  {files.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Selected files:</p>
                      <ul className="space-y-2">
                        {files.map((file, index) => (
                          <li key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span className="text-sm text-gray-600 truncate max-w-[80%]">
                              {file.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {message && (
                    <div className={`p-3 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                      {message.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isUploading || files.length === 0}
                    className={`w-full py-2 px-4 rounded-md text-white ${isUploading || files.length === 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                  >
                    {isUploading ? 'Uploading...' : 'Upload Certificates'}
                  </button>
                </form>
              </div>
              <DialogFooter>
                {/* <Button type="submit" onClick={handleSubmitChange}>{!isLoading ? 'Save changes' : <svg aria-hidden="true" className="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                                            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                                        </svg>}</Button> */}

              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive" disabled={viewfiles.length === 0}>
                Remove Certificates
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Remove Certificates</DialogTitle>
                <DialogDescription>
                  Select the certificates you want to remove. This action cannot be undone.
                </DialogDescription>
              </DialogHeader>

              <div className="max-h-[60vh] overflow-y-auto py-4">
                <div className="space-y-4">
                  {viewfiles.map((file, index) => (
                    <div key={index} className="flex items-center space-x-3 border rounded-lg p-3">
                      <Checkbox
                        id={`certificate-${index}`}
                        checked={selectedCertificates.includes(file.certificatesId)}
                        onCheckedChange={(checked: boolean) => {
                          // setSelectedCertificates(prev =>
                          //   checked
                          //     ? [...prev, file.name]
                          //     : prev.filter(name => name !== file.name)
                          // );
                          if (typeof checked === "boolean") {
                            setSelectedCertificates(prev =>
                              checked
                                ? [...prev, file.certificatesId]
                                : prev.filter(id => id !== file.certificatesId)
                            );
                          }
                        }}
                      />
                      <label
                        htmlFor={`certificate-${index}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {file.attachment}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <DialogFooter className="sm:justify-between">
                <div className="flex items-center text-sm text-gray-500">
                  {selectedCertificates.length} certificate(s) selected
                </div>
                <div className="flex space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedCertificates([])}
                  >
                    Clear Selection
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={selectedCertificates.length === 0 || isRemoving}
                    onClick={handleRemoveCertificates}
                  >
                    {isRemoving ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Removing...
                      </>
                    ) : (
                      'Remove Selected'
                    )}
                  </Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      {loading ?
        <div>Loading...</div> :
        <div className="border rounded-lg p-4 bg-white shadow-sm">
          {viewfiles.length !== 0 ? (
            // <div className="max-w-full mx-auto"> {/* Adjust max-w value as needed */}
            //   <div className="w-full overflow-x-auto">
            //     <div className="inline-flex gap-4 p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 max-h-[200px] overflow-y-auto">
              {viewfiles.map((file, index) => (
                <div
                  key={index}
                  // className="flex flex-row items-center gap-4 p-8 border-2 border-dashed rounded-lg min-w-[200px]"
                  className="flex items-center justify-between border-2 border-dashed rounded-lg p-4 min-h-[80px]"
                >
                  {/* <FileIcon className="h-5 w-5 text-gray-400" />
                      <p className="text-sm text-gray-600">{file.attachment}</p> */}
                  <div className="flex items-center space-x-3 overflow-hidden">
                    <FileIcon className="h-5 w-5 flex-shrink-0 text-gray-400" />
                    <p className="text-sm text-gray-600 truncate max-w-[120px]">
                      {file.attachment}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDownload(file.attachment)}
                    disabled={loading}
                    // className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    className="flex-shrink-0 flex items-center gap-2 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="h-4 w-4" />
                    {/* {loading ? 'Downloading...' : 'Download File'} */}
                  </button>
                </div>
              ))}


              {/* </div>
              </div> */}
            </div>
          ) : (
            <h3>No certificate found.</h3>
          )}
        </div>
      }
    </div>

  );
};

export default CertificateUpload;