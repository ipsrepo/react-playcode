import React from 'react';

const Application = () => {
    return (
        <>
            <h1>Application Portal</h1>
            <h6>Apply job</h6>
            <p>Please fill the following fields</p>

            <span title='close'>X</span>

            <div data-testid='custom-test-1'></div>
            <form>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" placeholder='Enter the name' value='Prakash' onChange={() => {
                    }}/>
                </div>

                <div>
                    <label htmlFor="bio">Bio</label>
                    <textarea id="bio"></textarea>
                </div>
                <div>
                    <label htmlFor='jobLocation'>Job Location</label>
                    <select id='jobLocation'>
                        <option value="">Select the country</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Canada">Canada</option>
                        <option value="India">India</option>
                        <option value="China">China</option>
                        <option value="Japan">Japan</option>
                        <option value="France">France</option>
                    </select>
                </div>
                <div>
                    <input type="checkbox" id="agree"/>
                    <label htmlFor="agree">I agree</label>
                </div>
                <button type="rest">Reset</button>
                <button type="submit">Submit</button>
            </form>
        </>
    );

}
export default Application;
