export const handleShareModalOpenChange = (
  nextOpen: boolean,
  onClose: () => void,
) => {
  if (!nextOpen) {
    onClose();
  }
};
