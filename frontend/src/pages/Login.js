import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const fromPath = (location.state && location.state.from && location.state.from.pathname) || '/';

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setFeedback(null);
    
    const result = await login(email.trim(), password);
    setLoading(false);
    
    if (result.success) {
      setFeedback('Login successful');
      navigate(fromPath, { replace: true });
    } else {
      setFeedback(result.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 px-3">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Login</CardTitle>
          <CardDescription>Sign in with your email/password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-4">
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
            {(feedback || error) && (
              <p className="text-sm text-red-600">{error || feedback}</p>
            )}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-4 text-sm text-muted-foreground">
        New user? <a href="/register" className="text-blue-600 hover:underline">Sign up</a>
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        Demo credentials:
        <ul className="list-disc list-inside">
          <li>Email: admin@smartcanteen.com</li>
          <li>Password: password123</li>
        </ul>
      </div>
    </div>
  );
};

export default Login;
