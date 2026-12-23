export const modalStyle = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 'calc(100vw - 32px)', sm: 600 },
  maxHeight: 'calc(100vh - 32px)',
  overflowY: 'auto' as 'auto',
  boxSizing: 'border-box' as 'border-box',
  bgcolor: 'background.paper',
  boxShadow: 24,
  borderRadius: '16px',
  p: { xs: 2.5, sm: 4 },
};
