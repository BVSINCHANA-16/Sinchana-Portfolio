import React, { useState } from 'react';
import { Award, ExternalLink, FileCheck2, Upload } from 'lucide-react';

export default function CertificationCard({ cert }) {
  const [uploadedPreview, setUploadedPreview] = useState('');

  const handleCertUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activeImage = uploadedPreview || cert.image;

  return (
    <article className="card cert-card">
      <div className="cert-preview">
        {activeImage ? (
          <img
            src={activeImage}
            alt={`${cert.issuer} certificate for ${cert.title}`}
            loading="lazy"
          />
        ) : (
          <div className="cert-frame-placeholder">
            <Award size={30} style={{ color: 'var(--accent-lavender)' }} />
            <strong style={{ fontSize: '0.92rem' }}>Certificate Preview Placeholder</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Add image in <code>portfolioData.js</code> or preview below
            </span>
            <label className="profile-upload-label" style={{ marginTop: '0.25rem' }}>
              <Upload size={14} />
              <span>Preview Certificate Image</span>
              <input type="file" accept="image/*" onChange={handleCertUpload} hidden />
            </label>
          </div>
        )}
      </div>

      <div className="cert-body">
        <span className="cert-issuer">{cert.issuer}</span>
        <h3>{cert.title}</h3>
        <p className="cert-details">{cert.completionDetails}</p>

        <div className="cert-actions">
          {cert.verificationLink ? (
            <a
              href={cert.verificationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={14} />
              Verify Credential
            </a>
          ) : (
            <span className="placeholder-link-badge" title={cert.verificationPlaceholder}>
              <FileCheck2 size={14} />
              Verification Link (Editable)
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
