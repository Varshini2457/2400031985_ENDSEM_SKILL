// src/hooks/useForm.js
import { useState } from 'react';

const useForm = (initialValues = {}, onSubmit = () => {}) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    console.log(`Input Changed: ${name} = ${value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', values);
    onSubmit(values);
  };

  const reset = () => setValues(initialValues);

  return { values, handleChange, handleSubmit, reset };
};

export default useForm;
