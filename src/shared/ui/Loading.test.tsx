import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Loading from './Loading';

describe('Loading', () => {
  it('renders the loading spinner', () => {
    const { container } = render(<Loading />);
    // Check for the container
    const spinnerContainer = container.firstChild;
    expect(spinnerContainer).toHaveClass('flex', 'items-center', 'justify-center');

    // Check for the spinner element (motion.div)
    // Since it's a motion component, we can check for the class names on the child
    const spinner = container.querySelector('.rounded-full');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('border-primary', 'border-t-transparent');
  });
});
