import { h } from "../H.js";

export default function Body() {
  return h(
    "main",
    { class: "main-body" },
    h("section", null, "This is the main content of the site."),
    h("section", null, "Here is some more information."),
  );
}
