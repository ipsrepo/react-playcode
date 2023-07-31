import {render, screen} from '@testing-library/react';
import Button from './button';
import user from '@testing-library/user-event';


describe('Button', () => {
    test('should render a button', () => {
        render(<Button/>)
        const button = screen.getByRole('button', {name: /click me!/i})
        expect(button).toBeInTheDocument()
    })

    test('should call the handler function when clicked', async () => {
        const clickHandler = jest.fn()
        user.setup();
        render(<Button onClick={clickHandler}/>)
        const button = screen.getByRole('button', {name: /click me!/i})

        await user.click(button);
        expect(clickHandler).toHaveBeenCalledTimes(1);
    });
});
