import React, { useState, useEffect } from 'react';
import './index.css';

const App = () => {
  const [schools, setSchools] = useState(() => {
    const saved = localStorage.getItem('schools');
    return saved ? JSON.parse(saved) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    type: 'Private'
  });

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [schoolToDelete, setSchoolToDelete] = useState(null);

  useEffect(() => {
    localStorage.setItem('schools', JSON.stringify(schools));
  }, [schools]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingSchool) {
      setSchools(schools.map(s => s.id === editingSchool.id ? { ...formData, id: s.id } : s));
    } else {
      setSchools([...schools, { ...formData, id: Date.now() }]);
    }
    resetForm();
  };

  const handleEdit = (school) => {
    setEditingSchool(school);
    setFormData(school);
    setIsModalOpen(true);
  };

  const initiateDelete = (school) => {
    setSchoolToDelete(school);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setSchools(schools.filter(s => s.id !== schoolToDelete.id));
    setIsDeleteModalOpen(false);
    setSchoolToDelete(null);
  };

  const resetForm = () => {
    setFormData({ name: '', address: '', email: '', phone: '', type: 'Private' });
    setEditingSchool(null);
    setIsModalOpen(false);
  };

  const filteredSchools = schools.filter(school => 
    school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    school.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>EduManage Pro</h1>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Search schools..." 
            style={{ flex: 1, minWidth: '200px' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => { resetForm(); setIsModalOpen(true); }}>
            <span>+</span> Add New School
          </button>
        </div>
      </header>

      {filteredSchools.length > 0 ? (
        <div className="school-grid">
          {filteredSchools.map(school => (
            <div key={school.id} className="school-card">
              <span className="badge badge-blue">{school.type}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{school.name}</h3>
              <p>
                📍 {school.address}<br />
                📧 {school.email}<br />
                📞 {school.phone}
              </p>
              <div className="card-actions">
                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => handleEdit(school)}>
                  Edit
                </button>
                <button className="btn btn-danger" style={{ padding: '0.75rem' }} onClick={() => initiateDelete(school)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No schools found</h2>
          <p>Get started by adding your first school to the system.</p>
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingSchool ? 'Update School' : 'Add New School'}</h2>
            <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
              <div className="form-group">
                <label>School Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter school name"
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea 
                  required 
                  rows="2"
                  value={formData.address} 
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  placeholder="School location"
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Email</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="contact@school.com"
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+1 234 567"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>School Type</label>
                <select 
                  value={formData.type} 
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="Private">Private</option>
                  <option value="Public">Public</option>
                  <option value="International">International</option>
                </select>
              </div>
              <div className="card-actions" style={{ marginTop: '2rem' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={resetForm}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  {editingSchool ? 'Save Changes' : 'Create School'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 style={{ color: 'var(--danger)' }}>Confirm Deletion</h2>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
              Are you sure you want to delete <strong>{schoolToDelete?.name}</strong>? This action cannot be undone.
            </p>
            <div className="card-actions" style={{ marginTop: '2rem' }}>
              <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </button>
              <button className="btn btn-danger" style={{ flex: 1 }} onClick={confirmDelete}>
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

  );
};

export default App;
