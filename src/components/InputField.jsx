// src/components/InputField.jsx
import React from 'react';

const InputField = ({ label, type = 'text', name, value, onChange, placeholder }) => {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: 'block', marginBottom: 6 }}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{ padding: 8, width: '100%', boxSizing: 'border-box' }}
      />
    </div>
  );
};

export default InputField;
