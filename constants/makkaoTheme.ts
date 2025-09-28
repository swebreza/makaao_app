import { Dimensions } from 'react-native';

export const COLORS = {
  // Primary colors
  primary: '#1F1F24',
  accent: '#FEFE00',
  
  // Background colors
  background: '#FFFFFF',
  backgroundDark: '#F8F9FA',
  surface: '#FFFFFF',
  
  // Text colors
  text: '#1F1F24',
  textSecondary: '#6B7280',
  textInverse: '#FFFFFF',
  
  // Status colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Grayscale
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
};

export const TYPOGRAPHY = {
  // Font sizes
  h1: 28,
  h2: 24,
  h3: 20,
  h4: 18,
  body1: 16,
  body2: 14,
  caption: 12,
  
  // Font weights
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

const { width, height } = Dimensions.get('window');

export const DEVICE = {
  width,
  height,
  isSmallDevice: width < 375,
};

export const makeStyles = (colors: any) => ({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: SPACING.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    ...SHADOWS.sm,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: BORDER_RADIUS.pill,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: colors.textInverse,
    fontSize: TYPOGRAPHY.body1,
    fontWeight: TYPOGRAPHY.bold,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: colors.gray300,
    padding: SPACING.sm,
    fontSize: TYPOGRAPHY.body1,
    color: colors.text,
  },
});
