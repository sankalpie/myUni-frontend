// changed this hook to handle visibility of as many password fields as we want 
import { useState } from 'react';

// by default, parameter (number of password fields) is 1
const useTogglePassword = (fields: number = 1) => {
    const initialVisibilities = [];
    //initially all password fields are set to false (non-visible)
    for (let i = 0; i < fields; i++) {
        initialVisibilities.push(false);
    }

    const [visibilities, setVisibilities] = useState(initialVisibilities);

    //call this function (with the field number as parameter) to toggle visibility
    const toggleVisibility = (index: number) => {
        setVisibilities(prevVisibilities => {
            const newVisibilities = prevVisibilities.slice();
            newVisibilities[index] = !newVisibilities[index];
            return newVisibilities;
        });
    };

    return {
        visibilities,
        toggleVisibility
    };
};

export default useTogglePassword;
