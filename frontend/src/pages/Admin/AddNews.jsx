import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Form from '../../components/ui/Form';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { createNews } from '../../services/newsService';

const AddNews = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0] // Today's date in YYYY-MM-DD format
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await createNews(formData);
      navigate('/admin/news');
    } catch (error) {
      console.error('Error creating news:', error);
      setError('Failed to create news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add New News</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <Form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="News Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter news title"
        />

        <Input
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            name="content"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={formData.content}
            onChange={handleChange}
            rows="8"
            placeholder="Enter news content"
            required
          />
        </div>

        <div className="flex space-x-4">
          <Button type="submit" disabled={loading}>
            {loading ? 'Creating News...' : 'Create News'}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate('/admin/news')}
          >
            Cancel
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddNews;