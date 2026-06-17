import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChatPlayground } from '../../src/components/ChatPlayground/ChatPlayground';

// Public chat is disabled site-wide (CHAT_ENABLED = false in ChatPlayground):
// the component renders a "demo on request" notice instead of the interactive
// playground. When the chat is re-enabled (CHAT_ENABLED = true), restore the
// max_tokens default tests — see this file's git history before this commit.
vi.mock('@/hooks/useChatStream', () => ({
  useChatStream: () => ({
    assistantText: '',
    isStreaming: false,
    error: null,
    send: vi.fn(),
    stop: vi.fn(),
  }),
}));

describe('ChatPlayground (public chat disabled)', () => {
  it('shows the demo-request notice instead of the chat', () => {
    render(<ChatPlayground modelId="ailiance" modelDisplayName="Auto" />);
    expect(screen.getByRole('heading', { name: /indisponible au public/i })).toBeTruthy();
  });

  it('offers a demonstration contact CTA pointing at contact@ailiance.fr', () => {
    render(<ChatPlayground modelId="ailiance" modelDisplayName="Auto" />);
    const cta = screen.getByRole('link', { name: /demander une démonstration/i });
    expect(cta.getAttribute('href')).toContain('mailto:contact@ailiance.fr');
  });

  it('does not render the message input', () => {
    render(<ChatPlayground modelId="ailiance" modelDisplayName="Auto" />);
    expect(screen.queryByPlaceholderText(/écrivez un message/i)).toBeNull();
  });
});
