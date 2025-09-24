const { Resource } = require('../models');
const path = require('path');

const getResources = async (req, res) => {
  try {
    const resources = await Resource.findAll({
      include: [{
        model: require('../models/User'),
        as: 'uploader',
        attributes: ['name']
      }],
      order: [['created_at', 'DESC']]
    });

    const formattedResources = resources.map(resource => ({
      id: resource.id,
      title: resource.title,
      type: resource.type,
      description: resource.description,
      url: resource.url,
      uploadedBy: resource.uploader ? resource.uploader.name : null
    }));

    res.json(formattedResources);
  } catch (error) {
    console.error('Get resources error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const uploadResource = async (req, res) => {
  try {
    const { title, type, description, branch_id } = req.body;
    const uploaded_by = req.user.id;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File is required' });
    }

    const url = `/uploads/${req.file.filename}`;

    const resource = await Resource.create({
      title,
      type,
      description,
      url,
      uploaded_by,
      branch_id: branch_id || req.user.branch_id // default to user's branch if not specified
    });

    res.status(201).json({
      success: true,
      resource: {
        id: resource.id,
        title: resource.title,
        type: resource.type,
        description: resource.description,
        url: resource.url
      }
    });
  } catch (error) {
    console.error('Upload resource error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateResource = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const [updatedRowsCount] = await Resource.update(updates, { where: { id } });

    if (updatedRowsCount === 0) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    const updatedResource = await Resource.findByPk(id);
    res.json({ success: true, resource: updatedResource });
  } catch (error) {
    console.error('Update resource error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteResource = async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await Resource.findByPk(id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    // Delete file from filesystem if it exists
    if (resource.url) {
      const filePath = path.join(__dirname, '..', resource.url);
      const fs = require('fs');
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await resource.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete resource error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const downloadResource = async (req, res) => {
  try {
    const { id } = req.params;

    const resource = await Resource.findByPk(id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    const filePath = path.join(__dirname, '..', resource.url);
    const fs = require('fs');

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, message: 'File not found' });
    }

    res.download(filePath, resource.title + path.extname(resource.url));
  } catch (error) {
    console.error('Download resource error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getResources,
  uploadResource,
  updateResource,
  deleteResource,
  downloadResource
};