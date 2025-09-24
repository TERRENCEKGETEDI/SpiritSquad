const { News, User } = require('../models');

const getNews = async (req, res) => {
  try {
    const news = await News.findAll({
      include: [{
        model: User,
        as: 'author',
        attributes: ['name']
      }],
      order: [['date', 'DESC']]
    });

    const formattedNews = news.map(item => ({
      id: item.id,
      title: item.title,
      content: item.content,
      date: item.date,
      author: item.author ? item.author.name : null
    }));

    res.json(formattedNews);
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const createNews = async (req, res) => {
  try {
    const { title, content, date } = req.body;
    const author_id = req.user.id;

    const news = await News.create({
      title,
      content,
      date,
      author_id
    });

    res.status(201).json({
      id: news.id,
      title: news.title,
      content: news.content,
      date: news.date,
      author: req.user.name
    });
  } catch (error) {
    console.error('Create news error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [updatedRowsCount] = await News.update(updates, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    const updatedNews = await News.findByPk(id, {
      include: [{
        model: User,
        as: 'author',
        attributes: ['name']
      }]
    });

    res.json({
      id: updatedNews.id,
      title: updatedNews.title,
      content: updatedNews.content,
      date: updatedNews.date,
      author: updatedNews.author ? updatedNews.author.name : null
    });
  } catch (error) {
    console.error('Update news error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRowsCount = await News.destroy({ where: { id } });

    if (deletedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'News not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Delete news error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getNews,
  createNews,
  updateNews,
  deleteNews
};