import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Form from '../../components/ui/Form';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { useAuthContext } from '../../state/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuthContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(email, password);
      const user = response.user;

      let role = 'student';
      if (user.becRole === 'BEC Committee') role = 'bec_committee';
      else if (user.becRole === 'NEC Member') role = 'nec_member';
      else if (user.becRole === 'Master Admin') role = 'master_admin';
      else if (user.becRole === 'Sponsor') role = 'sponsor';

      // Role-based redirect
      if (role === 'master_admin') {
        navigate('/master-admin/dashboard');
      } else if (role === 'bec_committee' || role === 'nec_member') {
        navigate('/admin/dashboard');
      } else if (role === 'sponsor') {
        navigate('/sponsors/dashboard');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Login failed:', error.message || error);
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <Form onSubmit={handleSubmit}>
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit">Login</Button>
      </Form>
      <p className="mt-4">Don't have an account? <Link to="/auth/register" className="text-blue-600">Register</Link></p>
    </div>
  );
};

export default Login;