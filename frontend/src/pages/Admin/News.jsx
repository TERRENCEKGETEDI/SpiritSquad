import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { getNews, deleteNews } from '../../services/newsService';
import { useAuthContext } from '../../state/AuthContext';

const News = () => {
  const { isAdmin } = useAuthContext();
  const navigate = useNavigate();
  const [news, setNews] = useState([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const newsData = await getNews();
      setNews(newsData);
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const handleEdit = (newsItem) => {
    navigate(`/admin/news/edit/${newsItem.id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this news?')) {
      try {
        await deleteNews(id);
        fetchNews();
      } catch (error) {
        console.error('Error deleting news:', error);
      }
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Manage News</h1>
      {isAdmin() && (
        <Button onClick={() => navigate('/admin/news/add')} className="mb-4">Add News</Button>
      )}
      <div className="space-y-4">
        {news.map(item => (
          <div key={item.id} className="bg-white p-4 shadow rounded flex justify-between items-center">
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.date} by {item.author}</p>
            </div>
            <div className="space-x-2">
              {isAdmin() && (
                <>
                  <Button onClick={() => handleEdit(item)} variant="secondary">Edit</Button>
                  <Button onClick={() => handleDelete(item.id)} variant="danger">Delete</Button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;