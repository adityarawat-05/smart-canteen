import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Register = () => {
  const navigate = useNavigate();
  const { register, error } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setFeedback(null);

    if (!name || !email || !password || !confirmPassword) {
      setFeedback('Please complete all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setFeedback('Passwords do not match.');
      return;
    }

    setLoading(true);
    const result = await register(name.trim(), email.trim(), password, confirmPassword);
    setLoading(false);

    if (result.success) {
      setFeedback('Account created successfully! Redirecting...');
      setTimeout(() => navigate('/', { replace: true }), 1500);
    } else {
      setFeedback(result.message || 'Registration failed.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 px-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Sign Up</CardTitle>
          <CardDescription>Create a new account to start ordering.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block font-medium mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                disabled={loading}
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                disabled={loading}
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                disabled={loading}
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
                disabled={loading}
                required
              />
            </div>
            {(feedback || error) && (
              <p className={`text-sm ${feedback?.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                {error || feedback}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-4 text-sm text-muted-foreground">
        Already registered? <a href="/login" className="text-blue-600 hover:underline">Login</a>
      </div>
    </div>
  );
};

export default Register;
