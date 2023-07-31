import Counter from './counter';
import {render, screen} from '@testing-library/react'
import user from '@testing-library/user-event';

describe('Counter', () => {
    test('render correctly', () => {
        render(<Counter/>);
        const countElement = screen.getByRole('heading');
        expect(countElement).toBeInTheDocument();

        const buttonElement = screen.getByRole('button', {
            name: 'Increment'
        });
        expect(buttonElement).toBeInTheDocument();
    });

    test('render count of 0', () => {
        render(<Counter/>);
        const countElement = screen.getByRole('heading');
        expect(countElement).toHaveTextContent('0');
    })

    test('render count of 1 after clicking increment button', async () => {
        user.setup();
        render(<Counter/>);
        const buttonElement = screen.getByRole('button', {
            name: 'Increment'
        });
        await user.click(buttonElement);

        const countElement = screen.getByRole('heading');
        expect(countElement).toHaveTextContent('1');

    })

    test('render count of 2 after clicking increment button twice', async () => {
        user.setup();
        render(<Counter/>)
        const buttonElement = screen.getByRole('button', {
            name: 'Increment'
        });
        await user.click(buttonElement);
        await user.click(buttonElement);

        const countElement = screen.getByRole('heading');
        expect(countElement).toHaveTextContent('2');
    });

    test('render a count of 10 after clicking the set button', async () => {
        user.setup();
        const input = '10';
        render(<Counter/>)
        const amountInput = screen.getByRole('spinbutton');

        await user.type(amountInput, input);
        expect(amountInput).toHaveValue(+input);

        const setButton = screen.getByRole('button', {
            name: 'Set'
        });

        await user.click(setButton);
        const countElement = screen.getByRole('heading');
        expect(countElement).toHaveTextContent(+input);

    });

    test('element are focused in the right order', async () => {
        user.setup();
        render(<Counter/>);
        const incrementButtonElement = screen.getByRole('button', {
            name: 'Increment'
        });
        const amountInput = screen.getByRole('spinbutton');
        const setButton = screen.getByRole('button', {
            name: 'Set'
        });
        await user.tab();
        expect(incrementButtonElement).toHaveFocus();
        await user.tab();
        expect(amountInput).toHaveFocus();
        await user.tab();
        expect(setButton).toHaveFocus();
    })
})
