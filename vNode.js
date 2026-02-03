export default function mount(vnode, container) {
  // Handle plain text/number nodes
  if (typeof vnode === "string" || typeof vnode === "number") {
    const textNode = document.createTextNode(vnode);
    container.appendChild(textNode);
    return textNode;
  }

  // Handle function components
  if (typeof vnode.type === "function") {
    const vnodeResult = vnode.type(vnode.props);
    return mount(vnodeResult, container);
  }

  // Handle DOM elements
  const el = document.createElement(vnode.type);
  if (vnode.props) {
    for (const [key, value] of Object.entries(vnode.props)) {
      el.setAttribute(key, value);
    }
  }

  if (vnode.children) {
    vnode.children.forEach((child) => {
      mount(child, el);
    });
  }

  container.appendChild(el);
  return el;
}
