import React, { createContext, useMemo, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import Theme from 'components/Theme';
import Header from 'components/Layout/Header';
import Footer, { FOOTER_HEIGHT } from 'components/Layout/Footer';
import { HEADER_HEIGHT } from 'components/Layout/Header/Header.style';

const BANNER_HEIGHT = '44px';

const blinkText = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.2;
  }
`;

const AnnouncementBanner = styled.div`
  position: relative;
  width: 100%;
  min-height: ${BANNER_HEIGHT};
  margin-top: ${HEADER_HEIGHT};
  margin-bottom: -${HEADER_HEIGHT};
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: ${({ theme }) => theme.colors.red};
  color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid rgba(0, 0, 0, 0.25);
  z-index: 9;

  @media screen and ${({ theme }) => theme.screenSizes.xl} {
    margin-top: 0;
    margin-bottom: 0;
  }
`;

const BlinkingBannerText = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 1.3;
  animation: ${blinkText} 1.4s ease-in-out infinite;

  @media screen and ${({ theme }) => theme.screenSizes.md} {
    font-size: 1.05rem;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Wrapper = styled.div<{ $isMenuOpen: boolean }>`
  position: relative;
  min-height: 100vh;
  overflow-y: ${({ $isMenuOpen }) => ($isMenuOpen ? 'hidden' : 'inherit')};
  overflow-x: hidden;
  height: ${({ $isMenuOpen }) =>
    $isMenuOpen ? `calc(870px + ${HEADER_HEIGHT})` : 'inherit'};

  @media (orientation: landscape) {
    overflow-y: ${({ $isMenuOpen }) => ($isMenuOpen ? 'inherit' : 'hidden')};
  }

  @media screen and ${({ theme }) => theme.screenSizes.lg} {
    height: inherit;
    overflow-y: inherit;
  }
`;

const ContentWrapper = styled.div`
  padding: 0 0 ${FOOTER_HEIGHT} 0;
`;

type Props = {
  children?: React.ReactNode;
};

type BurgerContextType =
  [boolean, React.Dispatch<React.SetStateAction<boolean>>] | [null, null];

export const BurgerContext = createContext<BurgerContextType>([null, null]);

const Layout = ({ children = null }: Props) => {
  const [isMenuOpen, toggleMenu] = useState(false);
  const BurgerContextValue = useMemo<BurgerContextType>(
    () => [isMenuOpen, toggleMenu],
    [isMenuOpen]
  );
  return (
    <Theme>
      <BurgerContext.Provider value={BurgerContextValue}>
        <Wrapper $isMenuOpen={isMenuOpen}>
          <Header />
          <AnnouncementBanner>
            <BlinkingBannerText>
              Zapraszamy do rezerwacji terminów na rok 2027
            </BlinkingBannerText>
          </AnnouncementBanner>
          <ContentWrapper>{children}</ContentWrapper>
          <Footer />
        </Wrapper>
      </BurgerContext.Provider>
    </Theme>
  );
};

export default Layout;
