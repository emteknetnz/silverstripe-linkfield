import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, Suspense, useMemo } from "react";
import PropTypes from "prop-types";
import { fieldHolder, useQuery, callApi, lazyComponent, buildDefaultValues, normaliseFields, RhfAdapter, SchemaForm, ApiError, useFormState, ErrorList } from "@silverstripe/admin";
const LINKS_URL = "/admin/api/linkfield/links";
const CreateButton = () => {
  const { errors, isSubmitting, submit } = useFormState();
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(ErrorList, { errors }),
    /* @__PURE__ */ jsx("button", { type: "button", className: "btn btn-secondary", disabled: isSubmitting, onClick: () => submit(), children: "Create link" })
  ] });
};
const NewLinkForm = ({ className, onCreated }) => {
  const schemaUrl = `${LINKS_URL}/new/schema?context[class]=${encodeURIComponent(className)}`;
  const { data, isLoading, error } = useQuery({
    queryKey: ["link-schema", className],
    queryFn: () => callApi("GET", schemaUrl, void 0, { "X-Formschema-Request": "schema,state" }),
    structuralSharing: false
  });
  const defaultValues = useMemo(
    () => data ? buildDefaultValues(normaliseFields(data.schema.fields, data.state && data.state.fields)) : {},
    [data]
  );
  const submit = async ({ values, dirtyNames }) => {
    const body = dirtyNames.reduce((result, name) => ({ ...result, [name]: values[name] }), { ClassName: className });
    try {
      onCreated(await callApi("POST", LINKS_URL, body));
    } catch (caught) {
      if (caught instanceof ApiError) {
        return { errors: caught.errors };
      }
      throw caught;
    }
    return {};
  };
  if (isLoading) {
    return /* @__PURE__ */ jsx("p", { children: "Loading" });
  }
  if (error) {
    return /* @__PURE__ */ jsx("p", { role: "alert", children: error.message });
  }
  return /* @__PURE__ */ jsxs(RhfAdapter, { defaultValues, onSubmit: submit, children: [
    /* @__PURE__ */ jsx(SchemaForm, { schema: data.schema, state: data.state }),
    /* @__PURE__ */ jsx(CreateButton, {})
  ] });
};
const LinkSummaryHolder = ({ link, type }) => {
  if (!type || !type.componentFile) {
    return /* @__PURE__ */ jsx("span", { children: link.LinkText || `Link ${link.ID}` });
  }
  const Summary = lazyComponent(type.componentFile);
  return /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("span", { children: "Loading" }), children: /* @__PURE__ */ jsx(Summary, { link }) });
};
LinkSummaryHolder.propTypes = {
  link: PropTypes.object.isRequired,
  type: PropTypes.object
};
const LinkField = ({ id, value, onChange, readOnly, disabled, types: typeMap }) => {
  const linkId = Number(value) || 0;
  const [typeKey, setTypeKey] = useState("");
  const current = useQuery({
    queryKey: ["link", linkId],
    queryFn: () => callApi("GET", `${LINKS_URL}/${linkId}`),
    enabled: linkId > 0
  });
  const types = Object.values(typeMap || {}).filter((type) => type.allowed);
  const currentType = current.data && Object.values(typeMap || {}).find((type) => type.className === current.data.meta.className);
  const isEditable = !readOnly && !disabled;
  const select = (link) => {
    onChange(null, { id, value: link.ID });
    setTypeKey("");
  };
  return /* @__PURE__ */ jsxs("div", { id, className: "link-field", children: [
    linkId && current.data ? /* @__PURE__ */ jsx(LinkSummaryHolder, { link: current.data, type: currentType }) : /* @__PURE__ */ jsx("span", { children: linkId ? `Link ${linkId}` : "No link" }),
    isEditable && linkId > 0 && /* @__PURE__ */ jsx("button", { type: "button", className: "btn btn-secondary", onClick: () => onChange(null, { id, value: 0 }), children: "Clear link" }),
    isEditable && /* @__PURE__ */ jsxs("select", { name: "LinkType", "aria-label": "Link type", value: typeKey, onChange: (event) => setTypeKey(event.target.value), children: [
      /* @__PURE__ */ jsx("option", { value: "", children: "Add a link of type" }),
      types.map((type) => /* @__PURE__ */ jsx("option", { value: type.key, children: type.title }, type.key))
    ] }),
    isEditable && typeKey && /* @__PURE__ */ jsx(NewLinkForm, { className: typeMap[typeKey].className, onCreated: select })
  ] });
};
LinkField.propTypes = {
  id: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  readOnly: PropTypes.bool,
  disabled: PropTypes.bool,
  types: PropTypes.object
};
NewLinkForm.propTypes = {
  className: PropTypes.string.isRequired,
  onCreated: PropTypes.func.isRequired
};
const LinkField_default = fieldHolder(LinkField);
export {
  LinkField_default as default
};
