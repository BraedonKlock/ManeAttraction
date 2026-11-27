const PRIMARY_MOUSE_BUTTON = 0;

export default function isPlainPrimaryClick(clickEvent) {
  const isModifierKeyPressed = clickEvent.metaKey || clickEvent.ctrlKey || clickEvent.shiftKey || clickEvent.altKey;
  return clickEvent.button === PRIMARY_MOUSE_BUTTON && !isModifierKeyPressed;
}
