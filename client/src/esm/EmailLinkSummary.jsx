import React from 'react';
import PropTypes from 'prop-types';

const EmailLinkSummary = ({ link }) => (
  <span className="link-summary">
    <strong>{link.LinkText || `Link ${link.ID}`}</strong>
    {' '}
    <span className="link-summary__url">{link.Email ? `mailto:${link.Email}` : ''}</span>
  </span>
);

EmailLinkSummary.propTypes = {
  link: PropTypes.object.isRequired,
};

export default EmailLinkSummary;
