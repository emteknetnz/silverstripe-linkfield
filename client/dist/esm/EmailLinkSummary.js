import { jsxs, jsx } from "react/jsx-runtime";
import "react";
import PropTypes from "prop-types";
const EmailLinkSummary = ({ link }) => /* @__PURE__ */ jsxs("span", { className: "link-summary", children: [
  /* @__PURE__ */ jsx("strong", { children: link.LinkText || `Link ${link.ID}` }),
  " ",
  /* @__PURE__ */ jsx("span", { className: "link-summary__url", children: link.Email ? `mailto:${link.Email}` : "" })
] });
EmailLinkSummary.propTypes = {
  link: PropTypes.object.isRequired
};
export {
  EmailLinkSummary as default
};
