import { useState } from 'react';
import AuthCard from '../../components/auth/AuthCard';
import RoleSelector from '../../components/auth/RoleSelector';
import RegisterForm from '../../components/auth/RegisterForm';

// ─── Register page ────────────────────────────────────────────────────────────

function Register() {
  // Admin cannot register — only buyer and seller are allowed here
  const [role, setRole] = useState('buyer');

  const subtitles = {
    buyer:  'Create your buyer account and start bidding today.',
    seller: 'Create your seller account and list your first item.',
  };

  return (
    <AuthCard
      title="Create an Account"
      subtitle={subtitles[role]}
      // Wider card to accommodate the two-column form grid comfortably
      className="max-w-lg"
    >
      <RoleSelector
        selected={role}
        onChange={setRole}
        allowedRoles={['buyer', 'seller']}
      />

      <RegisterForm role={role} />
    </AuthCard>
  );
}

export default Register;
