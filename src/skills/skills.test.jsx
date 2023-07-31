import {logRoles, render, screen} from '@testing-library/react';
import Skills from './skills';

describe('Skills', () => {
    const skills = ['HTML', 'CSS', 'Java', 'Javascript'];

    test('should render correctly', () => {
        render(<Skills skills={skills}/>);
        const listElement = screen.getByRole('list');
        expect(listElement).toBeInTheDocument();
    });

    test('Should render list correctly', () => {
        render(<Skills skills={skills}/>);
        const listElement = screen.getAllByRole('listitem');
        expect(listElement.length).toBe(skills.length);
    })

    test('should render the login button', () => {
        render(<Skills skills={skills}/>);
        const buttonElement = screen.getByRole('button', {
            name: 'Login'
        });
        expect(buttonElement).toBeInTheDocument();
    });

    test('start learning button not rendered', () => {
        render(<Skills skills={skills}/>);
        const buttonElement = screen.queryByRole('button', {
            name: 'Start Learning'
        });
        console.log(buttonElement);
        expect(buttonElement).not.toBeInTheDocument();
    })

    test('start learning button eventually displays', async () => {
        const view = render(<Skills skills={skills}/>);
        logRoles(view.container)
        screen.debug()
        const buttonElement = await screen.findByRole('button', {
                name: 'Start Learning'
            },
            {
                timeout: 3000
            }
        );
        screen.debug()
        expect(buttonElement).toBeInTheDocument();
    })
})
