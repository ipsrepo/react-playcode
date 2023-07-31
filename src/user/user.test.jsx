import Users from './users';
import {logRoles, render, screen} from '@testing-library/react';
import {server} from '../mocks/server';
import {rest} from 'msw';


describe('Users', () => {
    test('render correctly', () => {
        render(<Users/>);
        const textElement = screen.getByText(/Users/i);
        expect(textElement).toBeInTheDocument();
    });

    test('render users correctly', async () => {
        render(<Users/>);
        const users = await screen.findAllByRole('listitem');
        expect(users).toHaveLength(3);
    })

    test('Handle the error on user fetching', async () => {
        server.use(
            rest.get('https://jsonplaceholder.typicode.com/users',
                (req, res, ctx) => {
                    return res(
                        ctx.status(500),
                    )
                })
        )
        const view = render(<Users/>);
        logRoles(view.container)
        const textElement = await screen.findByText(/Error fetching users/i);
        // const textElement = screen.getByText(/Error fetching users/i);
        expect(textElement).toBeInTheDocument();
    });
});
