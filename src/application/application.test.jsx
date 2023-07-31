import Application from './application';
import {render, screen} from '@testing-library/react';

describe('Application', () => {
    test('render correctly', () => {
        render(<Application/>);
        // Heading
        const pageHeading = screen.getByRole('heading', {
            name: "Application Portal", level: 1
        });

        expect(pageHeading).toBeInTheDocument();
        const subHeading = screen.getByRole('heading', {
            name: "Apply job", level: 6
        })
        expect(subHeading).toBeInTheDocument();

        // Name Element
        const nameElement = screen.getByRole('textbox', {
            name: "Name"
        });
        expect(nameElement).toBeInTheDocument();

        const bioElement = screen.getByRole('textbox', {
            name: "Bio"
        })
        expect(bioElement).toBeInTheDocument();

        const jobLocationElement = screen.getByRole('combobox');
        expect(jobLocationElement).toBeInTheDocument();

        const termsElement = screen.getByRole('checkbox');
        expect(termsElement).toBeInTheDocument();

        const submitButtonElement = screen.getByRole('button', {
            name: "Submit"
        });
        expect(submitButtonElement).toBeInTheDocument();

        // reset button
        const resetButtonElement = screen.getByRole('button', {
            name: "Reset"
        });
        expect(resetButtonElement).toBeInTheDocument();
    })

    test('by label', () => {
        render(<Application/>);
        const nameElement2 = screen.getByLabelText('Name');
        expect(nameElement2).toBeInTheDocument();
    })

    test('by place holder', () => {
        render(<Application/>);
        const nameElement = screen.getByPlaceholderText('Enter the name')
        expect(nameElement).toBeInTheDocument();
    })

    test('by text', () => {
        render(<Application/>);
        const paragraphElement = screen.getByText('Please fill the following fields')
        expect(paragraphElement).toBeInTheDocument();
    });

    test('by display value', () => {
        render(<Application/>);
        const nameElement = screen.getByDisplayValue('Prakash')
        expect(nameElement).toBeInTheDocument();
    });
    test('by title', () => {
        render(<Application/>);
        const nameElement = screen.getByTitle('close')
        expect(nameElement).toBeInTheDocument();
    });

    test('by test id', () => {
        render(<Application/>);
        const nameElement = screen.getByTestId('custom-test-1')
        expect(nameElement).toBeInTheDocument();
    })
})
