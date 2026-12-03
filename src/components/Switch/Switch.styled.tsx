import { motion } from "framer-motion";
import styled from "styled-components";

interface SwitchProps {
  width?: string;
  height?: string;
  handleWidth?: string;
  handleHeight?: string;
  padding?: string;
}

export const Container = styled.button<SwitchProps>`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  flex: none;
  border: 0;
  background-color: ${(props) => props.theme.borderHover};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  border-radius: 999px;
  padding: ${(props) => props.padding};
  cursor: pointer;
  transition: background-color 0.15s ease;

  &[data-isOn="true"] {
    justify-content: flex-end;
    background-color: ${(props) => props.theme.accent};
  }
`;

export const Handle = styled(motion.div)<SwitchProps>`
  width: ${(props) => props.handleWidth};
  height: ${(props) => props.handleHeight};
  background-color: #ffffff;
  border-radius: 50%;
`;
