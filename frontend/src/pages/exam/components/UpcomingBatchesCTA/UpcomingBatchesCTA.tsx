import React from 'react';
import { CalendarDays, Megaphone, GraduationCap, PhoneCall, MessageSquare } from 'lucide-react';
import './UpcomingBatchesCTA.css';

interface UpcomingBatchesCTAProps {
  title?: string;
  subtitle?: string;
  onGateClasses?: () => void;
  onRegister?: () => void;
  onConsult?: () => void;
}

const UpcomingBatchesCTA: React.FC<UpcomingBatchesCTAProps> = ({
  title = 'Upcoming Batches',
  subtitle = 'Join our live, exam-focused batches with mentors and doubt resolution.',
  onGateClasses,
  onRegister,
  onConsult
}) => {
  return (
    <section className="batches-cta">
      <div className="batches-cta-inner">
        <div className="batches-cta-header">
          <div className="title-wrap">
            <Megaphone size={18} />
            <h3>{title}</h3>
          </div>
          <p className="subtitle">{subtitle}</p>
        </div>
        <div className="cta-actions">
          <button className="btn btn-primary" onClick={onGateClasses}>
            <GraduationCap size={16} />
            GATE Classes
          </button>
          <button className="btn btn-accent" onClick={onRegister}>
            <CalendarDays size={16} />
            Register / Enquire
          </button>
          <button className="btn btn-ghost" onClick={onConsult}>
            <PhoneCall size={16} />
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingBatchesCTA;
