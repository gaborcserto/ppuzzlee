import { expect, test } from '@jest/globals';
import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

import RootLayout from '../app/_layout';
import HomeScreen from '../app/index';
import NewGameScreen from '../app/new-game';

test('players can open game setup, select options, and return home', async () => {
  await renderRouter(
    { _layout: RootLayout, index: HomeScreen, 'new-game': NewGameScreen },
    { initialUrl: '/' },
  );

  expect(screen.getByRole('header', { name: 'ppuzzlee' })).toBeVisible();
  await fireEvent.press(screen.getByRole('link', { name: 'Play' }));
  expect(screen).toHavePathname('/new-game');
  expect(screen.getByRole('radio', { name: '6 by 6' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Medium' })).toBeChecked();
  await fireEvent.press(screen.getByRole('radio', { name: '4 by 4' }));
  await fireEvent.press(screen.getByRole('radio', { name: 'Hard' }));
  expect(screen.getByRole('radio', { name: '4 by 4' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Hard' })).toBeChecked();
  expect(screen.getByText('4 × 4 · Hard')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Start game, coming soon' })).toBeDisabled();
  await fireEvent.press(screen.getByRole('link', { name: 'Back to home' }));
  expect(screen).toHavePathname('/');
});
