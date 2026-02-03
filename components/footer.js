import { h } from "../H.js";

export default function Footer() {
  return h(
    "footer",
    { class: "main-footer" },
    h("p", null, "© 2024 My Site. All rights reserved."),
  );
}
