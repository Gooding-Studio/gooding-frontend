import { useEffect } from "react";
import { Backdrop, Panel } from "./Modal.styled";

interface ModalProps {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: number;
}

const Modal: React.FC<ModalProps> = ({
  label,
  onClose,
  children,
  maxWidth = 420,
}) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <Backdrop
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Panel role="dialog" aria-modal="true" aria-label={label} $maxWidth={maxWidth}>
        {children}
      </Panel>
    </Backdrop>
  );
};

export default Modal;
