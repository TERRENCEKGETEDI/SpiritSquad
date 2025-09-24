import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Form from '../../components/ui/Form';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { updateNews, getNews } from '../../services/newsService';

const EditNews = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    date: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        const newsData = await getNews();
        const newsItem = newsData.find(item => item.id === parseInt(id));
        if (newsItem) {
          setFormData({
            title: newsItem.title || '',
            content: newsItem.content || '',
            date: newsItem.date || ''
          });
        } else {
          setError('News item not found');
        }
      } catch (error) {
        console.error('Error fetching news item:', error);
        setError('Failed to load news item');
      } finally {
        setFetchLoading(false);
      }
    };

    if (id) {
      fetchNewsItem();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await updateNews(id, formData);
      navigate('/admin/news');
    } catch (error) {
      console.error('Error updating news:', error);
      setError('Failed to update news. Please try again.');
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

  if (fetchLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center">Loading news item...</div>
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center text-red-600">{error}</div>
        <Button onClick={() => navigate('/admin/news')} className="mt-4">
          Back to News
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit News</h1>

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
            {loading ? 'Updating News...' : 'Update News'}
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

export default EditNews;