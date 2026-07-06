import { useState } from 'react';
import AuthCard from '../../components/auth/AuthCard';
import RoleSelector from '../../components/auth/RoleSelector';
import LoginForm from '../../components/auth/LoginForm';

// ─── Login page ───────────────────────────────────────────────────────────────

function Login() {
  const [role, setRole] = useState('buyer');

  const headings = {
    buyer:  'Welcome Back',
    seller: 'Welcome Back',
    admin:  'Admin Portal',
  };

  const subtitles = {
    buyer:  'Sign in to your buyer account to start bidding.',
    seller: 'Sign in to your seller account to manage your listings.',
    admin:  'Restricted access. Authorised personnel only.',
  };

  return (
    <AuthCard
      title={headings[role]}
      subtitle={subtitles[role]}
    >
      <RoleSelector
        selected={role}
        onChange={setRole}
        allowedRoles={['buyer', 'seller', 'admin']}
      />

      <LoginForm role={role} />
    </AuthCard>
  );
}

export default Login;
