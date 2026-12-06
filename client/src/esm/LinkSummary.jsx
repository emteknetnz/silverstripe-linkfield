import React from 'react';
import PropTypes from 'prop-types';

const LinkSummary = ({ link }) => (
  <span className="link-summary">
    <strong>{link.LinkText || `Link ${link.ID}`}</strong>
    {' '}
    <span className="link-summary__url">{link.ExternalUrl || link.Phone || ''}</span>
  </span>
);

LinkSummary.propTypes = {
  link: PropTypes.object.isRequired,
};

export default LinkSummary;
