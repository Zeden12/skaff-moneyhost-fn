import { useState, useEffect } from "react";

export type ScreenSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

interface ResponsiveState {
  screenSize: ScreenSize;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  width: number;
  height: number;
}

const breakpoints = {
  xs: 480,
  sm: 768,
  md: 1024,
  lg: 1200,
  xl: 1400,
  "2xl": 1920,
};

export const useResponsive = (): ResponsiveState => {
  const [state, setState] = useState<ResponsiveState>({
    screenSize: "lg",
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isLandscape: false,
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const updateResponsiveState = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      let screenSize: ScreenSize = "lg";
      if (width < breakpoints.xs) screenSize = "xs";
      else if (width < breakpoints.sm) screenSize = "sm";
      else if (width < breakpoints.md) screenSize = "md";
      else if (width < breakpoints.lg) screenSize = "lg";
      else if (width < breakpoints.xl) screenSize = "xl";
      else screenSize = "2xl";

      const isMobile = width < breakpoints.sm;
      const isTablet = width >= breakpoints.sm && width < breakpoints.lg;
      const isDesktop = width >= breakpoints.lg;
      const isLandscape = width > height;

      setState({
        screenSize,
        isMobile,
        isTablet,
        isDesktop,
        isLandscape,
        width,
        height,
      });
    };

    // Initial call
    updateResponsiveState();

    // Add event listener
    window.addEventListener("resize", updateResponsiveState);
    window.addEventListener("orientationchange", updateResponsiveState);

    // Cleanup
    return () => {
      window.removeEventListener("resize", updateResponsiveState);
      window.removeEventListener("orientationchange", updateResponsiveState);
    };
  }, []);

  return state;
};

// Utility functions for responsive behavior
export const getResponsiveValue = <T>(
  values: Partial<Record<ScreenSize, T>>,
  defaultValue: T
): T => {
  const { screenSize } = useResponsive();

  // Try to find the most appropriate value
  const sizeOrder: ScreenSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
  const currentIndex = sizeOrder.indexOf(screenSize);

  // Look for the closest available value
  for (let i = currentIndex; i >= 0; i--) {
    const size = sizeOrder[i];
    if (values[size] !== undefined) {
      return values[size]!;
    }
  }

  return defaultValue;
};

// Hook for conditional rendering based on screen size
export const useBreakpoint = (breakpoint: ScreenSize): boolean => {
  const { screenSize } = useResponsive();
  const sizeOrder: ScreenSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"];
  const currentIndex = sizeOrder.indexOf(screenSize);
  const breakpointIndex = sizeOrder.indexOf(breakpoint);

  return currentIndex >= breakpointIndex;
};

// Hook for responsive grid columns
export const useResponsiveGrid = (defaultColumns: number = 1) => {
  const { screenSize } = useResponsive();

  const gridColumns = {
    xs: 1,
    sm: Math.min(2, defaultColumns),
    md: Math.min(3, defaultColumns),
    lg: Math.min(4, defaultColumns),
    xl: defaultColumns,
    "2xl": defaultColumns,
  };

  return gridColumns[screenSize];
};

// Hook for responsive spacing
export const useResponsiveSpacing = (defaultSpacing: number = 24) => {
  const { screenSize } = useResponsive();

  const spacing = {
    xs: Math.floor(defaultSpacing * 0.5),
    sm: Math.floor(defaultSpacing * 0.75),
    md: Math.floor(defaultSpacing * 0.875),
    lg: defaultSpacing,
    xl: Math.floor(defaultSpacing * 1.125),
    "2xl": Math.floor(defaultSpacing * 1.25),
  };

  return spacing[screenSize];
};

// Hook for responsive font sizes
export const useResponsiveFontSize = (defaultSize: number = 16) => {
  const { screenSize } = useResponsive();

  const fontSize = {
    xs: Math.floor(defaultSize * 0.875),
    sm: Math.floor(defaultSize * 0.9375),
    md: defaultSize,
    lg: Math.floor(defaultSize * 1.0625),
    xl: Math.floor(defaultSize * 1.125),
    "2xl": Math.floor(defaultSize * 1.25),
  };

  return fontSize[screenSize];
};

export default useResponsive;
