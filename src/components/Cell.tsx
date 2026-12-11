import styled, { keyframes, css } from "styled-components";
import type { CellValue } from "../types";
import { useTheme, type Theme } from "../context/ThemeContext";

interface CellProps {
  cell: CellValue;
  cellClick: () => void;
  isWinner: boolean;
}

const winPulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0.45);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(46, 204, 113, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(46, 204, 113, 0);
  }
`;

interface StyledCellProps {
  $theme: Theme;
  $isWinner: boolean;
  $mark: CellValue;
}

const StyledCell = styled.div<StyledCellProps>`
  ${({ $theme, $isWinner, $mark }) => {
    const isDark = $theme === "dark";

    const baseBg = isDark ? "#1e293b" : "#ffffff";
    const hoverBg = isDark ? "#334155" : "#f8f9fa";
    const borderColor = isDark ? "1px solid #334155" : "none";
    const shadow = isDark
      ? "0 2px 6px rgba(0, 0, 0, 0.4)"
      : "0 2px 4px rgba(0, 0, 0, 0.1)";

    const markColor =
      $mark === "X"
        ? isDark
          ? "#f87171"
          : "#e74c3c"
        : $mark === "O"
        ? isDark
          ? "#60a5fa"
          : "#3498db"
        : isDark
        ? "#f1f5f9"
        : "inherit";

    const textShadow = $isWinner
      ? "1px 1px 2px rgba(0, 0, 0, 0.25)"
      : $mark === "X"
      ? isDark
        ? "0 0 10px rgba(248, 113, 113, 0.25)"
        : "2px 2px 4px rgba(231, 76, 60, 0.2)"
      : $mark === "O"
      ? isDark
        ? "0 0 10px rgba(96, 165, 250, 0.25)"
        : "2px 2px 4px rgba(52, 152, 219, 0.2)"
      : "none";

    return css`
      background: ${$isWinner
        ? isDark
          ? "linear-gradient(45deg, #16a34a, #15803d)"
          : "linear-gradient(45deg, #2ecc71, #27ae60)"
        : baseBg};
      color: ${$isWinner ? "#ffffff" : markColor};
      border: ${$isWinner
        ? isDark
          ? "2px solid #4ade80"
          : "2px solid #27ae60"
        : borderColor};
      box-shadow: ${shadow};
      text-shadow: ${textShadow};

      &:hover {
        background: ${$isWinner
          ? isDark
            ? "linear-gradient(45deg, #15803d, #16a34a)"
            : "linear-gradient(45deg, #27ae60, #2ecc71)"
          : hoverBg};
        transform: scale(1.05);
      }
    `;
  }}

  border-radius: 8px;
  aspect-ratio: 1;
  cursor: pointer;
  transition: background-color 0.3s ease, border-color 0.25s ease, color 0.25s ease, transform 0.2s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2.5rem;
  font-weight: bold;

  ${({ $isWinner }) =>
    $isWinner &&
    css`
      animation: ${winPulse} 1.5s ease-in-out infinite;
      transform: scale(1.05);
    `}
`;

export function Cell({ cell, cellClick, isWinner }: CellProps) {
  const { theme } = useTheme();

  return (
    <StyledCell
      $theme={theme}
      $isWinner={isWinner}
      $mark={cell}
      onClick={cellClick}
    >
      {cell}
    </StyledCell>
  );
}