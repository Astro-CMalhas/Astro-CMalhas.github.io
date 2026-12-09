import { r as React } from "./index-578d8919.js";
// Respondent link for the Google Form (the /edit address is the owner's editor, which most visitors cannot open).
const FORM_URL =
  "https://docs.google.com/forms/d/1LRmtRSVam8yD2vMu3QEffmcp43ZuXtdpbJc-ae_HzJs/viewform";
const h = React.createElement;
function JudgeSignUp() {
  return h(
    React.Fragment,
    null,
    h(
      "header",
      { className: "page-head" },
      h(
        "div",
        null,
        h("h1", null, "Judge sign-up"),
        h(
          "p",
          { className: "lede" },
          "Sign up to judge our debate tournaments.",
        ),
      ),
    ),
    h(
      "section",
      { className: "card judge-signup" },
      h("p", null, "Use the form below to sign up. It opens in a new tab."),
      h(
        "a",
        {
          className: "btn btn-primary btn-large",
          href: FORM_URL,
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "Sign up as a judge",
      ),
    ),
  );
}
export { JudgeSignUp as default };
