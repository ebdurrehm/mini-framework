import { h } from "./H.js";
import mount from "./vNode.js";
import Header from "./components/header.js";
import Body from "./components/body.js";
import Footer from "./components/footer.js";

const container = document.getElementById("root");
const appVNode = h(
  "div",
  { id: "app-container" },
  h(Header, null, null),
  h(Body, null, null),
  h(Footer, null, null),
);

mount(appVNode, container);
