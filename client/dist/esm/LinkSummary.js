import { jsxs, jsx } from "react/jsx-runtime";
import "react";
import PropTypes from "prop-types";
const LinkSummary = ({ link }) => /* @__PURE__ */ jsxs("span", { className: "link-summary", children: [
  /* @__PURE__ */ jsx("strong", { children: link.LinkText || `Link ${link.ID}` }),
  " ",
  /* @__PURE__ */ jsx("span", { className: "link-summary__url", children: link.ExternalUrl || link.Phone || "" })
] });
LinkSummary.propTypes = {
  link: PropTypes.object.isRequired
};
export {
  LinkSummary as default
};
