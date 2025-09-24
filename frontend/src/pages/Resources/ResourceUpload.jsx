import React, { useState, useEffect } from 'react';
import Form from '../../components/ui/Form';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { uploadResource } from '../../services/resourceService';
import { getBranches } from '../../services/branchService';

const ResourceUpload = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('PDF');
  const [branchId, setBranchId] = useState('');
  const [file, setFile] = useState(null);
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const branchesData = await getBranches();
        setBranches(branchesData);
      } catch (error) {
        console.error('Error fetching branches:', error);
      }
    };
    fetchBranches();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please select a file');
      return;
    }
    setLoading(true);
    try {
      await uploadResource({
        title,
        description,
        type,
        branch_id: branchId,
        file
      });
      alert('Resource uploaded successfully');
      setTitle('');
      setDescription('');
      setType('PDF');
      setBranchId('');
      setFile(null);
    } catch (error) {
      console.error('Error uploading resource:', error);
      alert('Failed to upload resource');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upload Resource</h1>
      <Form onSubmit={handleSubmit}>
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Type</label>
          <select
            className="w-full p-2 border rounded"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="PDF">PDF</option>
            <option value="Video">Video</option>
            <option value="Document">Document</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Branch</label>
          <select
            className="w-full p-2 border rounded"
            value={branchId}
            onChange={(e) => setBranchId(e.target.value)}
          >
            <option value="">Select Branch (optional)</option>
            {branches.map(branch => (
              <option key={branch.id} value={branch.id}>{branch.name} - {branch.university}</option>
            ))}
          </select>
        </div>
        <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <Input label="File" type="file" onChange={(e) => setFile(e.target.files[0])} required />
        <Button type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload'}
        </Button>
      </Form>
    </div>
  );
};

export default ResourceUpload;