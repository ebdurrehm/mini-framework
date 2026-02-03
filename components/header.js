import { h } from "../H.js";

export default function Header() {
  return h(
    "header",
    { class: "main-header" },
    h("h1", { style: "color: blue;" }, "Welcome to My Site"),
    h(
      "nav",
      null,
      h("a", { href: "#home" }, "Home"),
      h("a", { href: "#about" }, "About"),
      h("a", { href: "#contact" }, "Contact"),
    ),
  );
}
