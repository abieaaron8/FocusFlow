import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Modal } from '../common/Modal.jsx';
import { Button } from '../common/Button.jsx';

export function LoginModal({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('k.takahashi@focusflow.edu');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (event) => {
    event.preventDefault();
    onClose();
    navigate('/dashboard');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Sign in to FocusFlow"
      subtitle="Enter your institutional workspace as Academic Registrar."
    >
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
        <div>
          <label htmlFor="ff-login-email" className="form-label small fw-medium">
            University Email
          </label>
          <input
            id="ff-login-email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="ff-login-pass" className="form-label small fw-medium">
            Passkey / Password
          </label>
          <input
            id="ff-login-pass"
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="ff-card-subtle p-3 d-flex align-items-center gap-2 small text-body-secondary">
          <Lock size={15} className="flex-shrink-0" aria-hidden="true" />
          <span>
            Demo session prefilled. Sign in to explore the live university ERP.
          </span>
        </div>

        <div className="d-flex justify-content-end gap-2 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Sign in to Workspace
          </Button>
        </div>
      </form>
    </Modal>
  );
}
