import { createContext, PropsWithChildren, useCallback, useContext, useEffect } from 'react';
import { useImmer } from 'use-immer';

import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export interface AppLayout {
  headerHeight: number;
  isMobile: boolean;
  isSmall: boolean;
}

export const LayoutContext = createContext({} as AppLayout);

export function useLayoutContext(): AppLayout {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayoutContext must be used within LayoutProvider');
  }
  return context;
}

const topHeaderHeightDefault = 48;
const topHeaderHeightSmall = 32;
const headerHeightMobile = 56;

export const layoutSettingsDefault = {
  headerHeightDefault: 128 + topHeaderHeightDefault,
  headerHeightMobile,
  headerHeightSmall: headerHeightMobile + topHeaderHeightSmall,
} as const;

export function LayoutProvider({ children }: PropsWithChildren<unknown>) {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('md'));
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const initState: AppLayout = {
    headerHeight: isMobile
      ? headerHeightMobile
      : isSmall
        ? layoutSettingsDefault.headerHeightSmall
        : layoutSettingsDefault.headerHeightDefault,
    isMobile,
    isSmall,
  };

  const [layout, updateLayout] = useImmer<AppLayout>(initState);

  const doUpdateLayout = useCallback((): void => {
    updateLayout((draft) => {
      draft.isMobile = isMobile;
      draft.isSmall = isSmall;
      draft.headerHeight = isMobile
        ? headerHeightMobile
        : isSmall
          ? layoutSettingsDefault.headerHeightSmall
          : layoutSettingsDefault.headerHeightDefault;
    });
  }, [isMobile, isSmall, updateLayout]);

  useEffect(() => {
    doUpdateLayout();
  }, [doUpdateLayout]);

  return <LayoutContext.Provider value={layout}>{children}</LayoutContext.Provider>;
}
