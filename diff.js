export function diff(oldNode, newNode) {
  // 1. Base Cases (Same as yours - perfect)
  if (!oldNode) return { type: "CREATE", newNode };
  if (!newNode) return { type: "REMOVE" };

  if (
    typeof oldNode !== typeof newNode ||
    oldNode.type !== newNode.type ||
    (typeof oldNode === "string" && oldNode !== newNode)
  ) {
    return { type: "REPLACE", newNode };
  }

  const propsPatches = {};
  const childrenPatches = [];

  // Diff Props
  if (oldNode.props && newNode.props) {
    for (const [key, value] of Object.entries(newNode.props)) {
      if (oldNode.props[key] !== value) propsPatches[key] = value;
    }
    for (const key in oldNode.props) {
      if (!(key in newNode.props)) propsPatches[key] = null;
    }
  }

  // Diff Children (Simultaneous DFS)
  const oldChildren = oldNode.children || [];
  const newChildren = newNode.children || [];
  const maxLength = Math.max(oldChildren.length, newChildren.length);

  for (let i = 0; i < maxLength; i++) {
    // RECURSION:
    childrenPatches.push(diff(oldChildren[i], newChildren[i]));
  }

  // 3. Return a single "UPDATE" patch containing everything
  return {
    type: "UPDATE",
    props: propsPatches,
    children: childrenPatches,
  };
}
