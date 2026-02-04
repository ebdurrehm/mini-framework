export function diff(oldNode, newNode) {
  if (!oldNode) {
    return { type: "CREATE", newNode };
  }

  if (!newNode) {
    return { type: "REMOVE" };
  }

  if (typeof oldNode !== typeof newNode) {
    return { type: "REPLACE", newNode };
  }

  if (typeof oldNode === "string" && oldNode !== newNode) {
    return { type: "REPLACE", newNode };
  }

  if (oldNode.type !== newNode.type) {
    return { type: "REPLACE", newNode };
  }

  if (oldNode.props) {
    const propsPatches = {};
    for (const [key, value] of Object.entries(newNode.props)) {
      if (oldNode.props[key] !== value) {
        propsPatches[key] = value;
      }
    }
    for (const key in oldNode.props) {
      if (!(key in newNode.props)) {
        propsPatches[key] = null; // Mark for removal
      }
    }
    if (Object.keys(propsPatches).length > 0) {
      return { type: "PROPS", props: propsPatches };
    }
  }

  const childrenPatches = [];
  const maxLength = Math.max(oldNode.children.length, newNode.children.length);
  for (let i = 0; i < maxLength; i++) {
    childrenPatches.push(diff(oldNode.children[i], newNode.children[i]));
  }

  return { type: "CHILDREN", children: childrenPatches };
}
