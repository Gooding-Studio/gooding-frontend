import styled from "styled-components";

export const Frame = styled.div`
  width: 100%;
  max-width: 560px;
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  text-align: center;
`;

export const Art = styled.div`
  width: 100%;
  max-width: 280px;

  svg {
    width: 100%;
    height: auto;
    display: block;
  }
`;

export const Message = styled.h1`
  margin: 0;
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 700;
  line-height: 1.5;
  min-height: 2.5em;
`;

export const Lead = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  color: ${(props) => props.theme.textTertiary};
  max-width: 28em;
`;

export const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
`;

export const Tag = styled.span`
  height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid ${(props) => props.theme.borderStrong};
  color: ${(props) => props.theme.textSecondary};
  font-size: 13px;
  display: inline-flex;
  align-items: center;
`;

export const Loading = styled.div`
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
