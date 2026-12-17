import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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
  expect(screen.queryByText(/some interests|computer engineering graduate/i)).toBeNull();
});

test('experience shows role dates and team labels', () => {
  render(<App />);
  expect(screen.getByText('January 2026 – April 2026')).toBeInTheDocument();
  expect(screen.getByText('September 2026 – Present')).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Bloomberg' })).toBeNull();
  expect(screen.getAllByRole('img', { name: 'Bloomberg' })).toHaveLength(2);
  for (const name of ['Buy-Side Trading', 'Broadcom Ltd. · Layer7 Gateway Team', 'Intern', 'Dell Technologies']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('capstone starts with the video and switches to a pausable workflow', () => {
  render(<App />);
  const video = screen.getByLabelText('AI Data Scientist demo');
  expect(video).toBeVisible();
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('src', expect.stringContaining('capstone-demo.mp4'));
  fireEvent.click(screen.getByRole('button', { name: 'How it works' }));
  expect(video).not.toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: /pause tool/i }));
  fireEvent.click(screen.getByRole('button', { name: /resume tool/i }));
  expect(screen.getByRole('button', { name: /pause tool/i })).toBeInTheDocument();
  const diagram = screen.getByRole('img', { name: /model results/i });
  const packet = within(diagram).getByTestId('packet');
  for (const label of [/database via MCP/i, /project context/i, /for preprocessing/i, /receiving prepared/i,
    /training a model/i, /receiving model results/i, /written answer to the user/i, /question and raw data/i]) {
    fireEvent.animationIteration(packet);
    expect(within(diagram).getByText(label)).toBeInTheDocument();
  }
  fireEvent.click(screen.getByRole('button', { name: 'Demo' }));
  expect(video).toBeVisible();
});

test('projects default to Systems and keep one category selected', () => {
  render(<App />);
  const filters = within(screen.getByRole('group', { name: 'Project filters' }));
  expect(filters.getAllByRole('button')[1]).toHaveAccessibleName('Mobile');
  const select = name => fireEvent.click(screen.getByRole('button', { name }));
  expect(screen.getByRole('button', { name: 'Systems', pressed: true })).toBeInTheDocument();
  expect(screen.getByText('Repository kept private out of fairness to future students.')).toBeInTheDocument();
  expect(screen.queryByText('Through 2024')).toBeNull();
  expect(screen.getByRole('img', { name: /hash ring/i })).toBeVisible();
  expect(screen.getByText('Distributed systems · Replication · Networking')).toBeVisible();
  select('Mobile');
  expect(screen.getByRole('img', { name: /schedules a pickup/i })).toBeVisible();
  expect(screen.queryByRole('img', { name: /hash ring/i })).toBeNull();
  expect(screen.getByText('2025 onwards')).toBeInTheDocument();
  expect(screen.queryByText('Through 2024')).toBeNull();
  expect(screen.getByRole('link', { name: /View dormdash.*GitHub/i })).toBeVisible();
  select('Networks');
  expect(screen.getByRole('img', { name: /retransmits a lost packet/i })).toBeVisible();
  expect(screen.getByText('Through 2024')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View tcp.*GitHub/i })).toBeVisible();
  expect(screen.queryByRole('button', { name: 'All' })).toBeNull();
  expect(screen.queryByText(/New experiments|Foundations/)).toBeNull();
  select('Networks');
  expect(screen.getByRole('button', { name: 'Networks', pressed: true })).toBeInTheDocument();
  expect(screen.queryByText('2025 onwards')).toBeNull();
  expect(screen.getByRole('article', { name: 'TCP Communication Instance' })).toBeVisible();
});

test('a project link selects and focuses its article until a category is chosen', async () => {
  const originalUrl = window.location.href;
  // jsdom implements focus but has no layout engine for scrolling.
  const originalScroll = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = jest.fn();
  window.history.replaceState(null, '', '#tcp');
  try {
    render(<App />);
    const article = await screen.findByRole('article', { name: 'TCP Communication Instance' });
    await waitFor(() => expect(article).toHaveFocus());
    fireEvent.click(screen.getByRole('button', { name: 'Data' }));
    expect(window.location.hash).toBe('#projects');
    expect(screen.getByRole('article', { name: 'Video Game Library DBMS' })).toBeVisible();
  } finally {
    Element.prototype.scrollIntoView = originalScroll;
    window.history.replaceState(null, '', originalUrl);
  }
});

test('Hardware shows one design at a time and defaults to the processor', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Hardware' }));
  expect(screen.getByText('2022–2023')).toBeVisible();
  expect(screen.getByRole('article', { name: 'RISC-V CPU' })).toBeVisible();
  expect(screen.queryByRole('article', { name: /Multicore Encryption/ })).toBeNull();
  expect(screen.queryByText(/Repository kept private/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Pause processor diagram' }));
  expect(screen.getByRole('button', { name: 'Resume processor diagram' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Encryption' }));
  expect(screen.queryByRole('article', { name: 'RISC-V CPU' })).toBeNull();
  expect(screen.getByRole('article', { name: /Multicore Encryption/ })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Pause encryption loop' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Processor' }));
  expect(screen.getByRole('button', { name: 'Pause processor diagram' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Systems' }));
  expect(screen.queryByText('2022–2023')).toBeNull();
});
