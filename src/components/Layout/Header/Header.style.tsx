import styled from 'styled-components';
import { BURGER_DIMENSIONS } from 'components/Layout/Menu/Burger/Burger.style';

export const HEADER_HEIGHT = '100px';

export const Wrapper = styled.header`
  position: fixed;
  background-color: ${({ theme }) => theme.colors.headerGray};
  top: 0;
  left: 0;
  width: 100%;
  display: grid;
  grid-template-columns: calc(2 * ${BURGER_DIMENSIONS}) 1fr;
  grid-template-rows: 1fr;
  justify-items: center;
  align-items: center;
  height: ${HEADER_HEIGHT};
  z-index: 10;

  svg {
    height: 100%;
    max-width: 100px;
    cursor: pointer;
    position: absolute;
    overflow: visible;
    left: 50%;
    transform: translateX(-50%) scale(1.2);
    z-index: 30;
  }

  @media screen and ${({ theme }) => theme.screenSizes.xl} {
    grid-template-columns: 1fr 7fr;
    grid-template-rows: 1fr;
    position: sticky;
  }
`;

export const LogoWrapper = styled.div`
  height: ${HEADER_HEIGHT};
  width: 100%;
  position: relative;
  grid-column: 2/3;

  @media screen and ${({ theme }) => theme.screenSizes.xl} {
    grid-column: 1/2;
  }
`;
