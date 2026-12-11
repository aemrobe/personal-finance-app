function ModalOverlay({ children }) {
  return (
    <div className="fixed z-40 inset-0 bg-black/15 border-2 border-red-500">
      {children}
    </div>
  );
}

export default ModalOverlay;
