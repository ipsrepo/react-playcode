import {render, screen} from '@testing-library/react';
import Greet from '../component/greet';


describe('Greet Component', () => {
    test('Greet rendering correctly', () => {
        render(<Greet/>);
        expect(screen.getByText(/Hello/i)).toBeInTheDocument();
    })

    test('Greet render with a name', () => {
        const name = 'Prakash';
        render(<Greet name={name}/>);
        const element = screen.getByText(new RegExp(`Hello ${name}`, 'i'));
        expect(element).toBeInTheDocument();
    })
    it('Greet render', () => {
        render(<Greet/>);
        expect(screen.getByText(/Hello/i)).toBeInTheDocument();
    })
})
