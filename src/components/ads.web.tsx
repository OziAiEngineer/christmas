import { type ReactNode } from 'react';

/** The browser preview has no ads. */
export const showAd = (_kind: string) => {};
export const AdFrame = ({ children }: { children: ReactNode }) => children;
export const NativeCard = () => null;
export const NativeStrip = (_: { more?: boolean }) => null;
