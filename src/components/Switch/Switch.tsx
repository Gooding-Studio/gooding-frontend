import { useState } from "react";
import { Container, Handle } from "./Switch.styled";

interface SwitchProps {
  /** 제어형으로 쓸 때. 주지 않으면 내부 상태로 동작한다. */
  checked?: boolean;
  onChange?: (next: boolean) => void;
  label?: string;
  /** 기존 호출부 호환 */
  callback?: () => void;
  width?: string;
  height?: string;
  handleWidth?: string;
  handleHeight?: string;
  padding?: string;
}

const spring = {
  type: "spring",
  stiffness: 700,
  damping: 30,
};

const Switch = ({
  checked,
  onChange,
  label,
  callback,
  width = "48px",
  height = "28px",
  handleWidth = "20px",
  handleHeight = "20px",
  padding = "4px",
}: SwitchProps) => {
  const [internal, setInternal] = useState(false);
  const isOn = checked ?? internal;

  const toggle = () => {
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
    callback?.();
  };

  return (
    <Container
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      data-ison={isOn}
      width={width}
      height={height}
      padding={padding}
      onClick={toggle}
    >
      <Handle
        layout
        transition={spring}
        handleWidth={handleWidth}
        handleHeight={handleHeight}
      />
    </Container>
  );
};

export default Switch;
