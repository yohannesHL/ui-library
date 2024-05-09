import type { Preview } from '@storybook/react-vite'
import React from 'react';
import '../src/index.css';
import { ThemeProvider } from '../src/components/base/ThemeProvider';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="light">
        <div className="min-h-screen bg-bg-primary text-text-primary p-4 antialiased">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;