import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './components/App';

test('navigation lists the portfolio sections and keeps LinkedIn as the only contact', () => {
  render(<App />);
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
    'href', 'https://www.linkedin.com/in/yahya-abouelmagd/'
  );
  expect(nav.getAllByRole('link').map(link => link.hash)).toEqual([
    '#top', '#work-experience', '#capstone', '#projects', ''
  ]);
  expect(screen.queryByText(/resume|résumé|@gmail/i)).toBeNull();
  expect(screen.getByText("January 2026 – April 2026")).toBeInTheDocument();
  expect(screen.queryByText(/some interests/i)).toBeNull();
  expect(screen.getByText('September 2026 – Present')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Bloomberg' })).toBeNull();
  expect(screen.getAllByRole('img', { name: 'Bloomberg' })).toHaveLength(2);
  for (const name of ['Buy-Side Trading', 'Broadcom Ltd. · Layer7 Gateway Team', 'Intern', 'Dell Technologies']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('the workflow has a text equivalent and can be paused and resumed', () => {
  render(<App />);
  expect(screen.queryByText(/computer engineering graduate/i)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /pause tool/i }));
  fireEvent.click(screen.getByRole('button', { name: /resume tool/i }));
  expect(screen.getByRole('button', { name: /pause tool/i })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /monthly totals/i })).toBeInTheDocument();
});

test('projects default to Systems and keep one category selected', () => {
  render(<App />);
  const filters = within(screen.getByRole('group', { name: 'Project filters' }));
  expect(filters.getAllByRole('button')[1]).toHaveAccessibleName('Mobile');
  const select = name => fireEvent.click(screen.getByRole('button', { name }));
  expect(screen.getByRole('button', { name: 'Systems', pressed: true })).toBeInTheDocument();
  expect(screen.getByText('Repository kept private out of fairness to future students.')).toBeInTheDocument();
  expect(screen.queryByText('Through 2024')).toBeNull();
  select('Mobile');
  expect(screen.getByText('2025 onwards')).toBeInTheDocument();
  expect(screen.queryByText('Through 2024')).toBeNull();
  expect(screen.getByRole('link', { name: /View dormdash.*GitHub/i })).toBeVisible();
  select('Networks');
  expect(screen.getByText('Through 2024')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View tcp.*GitHub/i })).toBeVisible();
  expect(screen.queryByRole('button', { name: 'All' })).toBeNull();
  expect(screen.queryByText(/New experiments|Foundations/)).toBeNull();
  select('Networks');
  expect(screen.getByRole('button', { name: 'Networks', pressed: true })).toBeInTheDocument();
  expect(screen.queryByText('2025 onwards')).toBeNull();
  expect(screen.getByRole('article', { name: 'TCP Communication Instance' })).toBeVisible();
});
