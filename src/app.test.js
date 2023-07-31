import {render, screen} from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
    render(<App/>);
    const expectedText = screen.getByText(/React App/i);
    expect(expectedText).toBeInTheDocument();
});
