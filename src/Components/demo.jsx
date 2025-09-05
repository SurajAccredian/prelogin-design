import React, { useState } from 'react';

const WordpressPasswordGenerator = () => {
  const [password, setPassword] = useState('');

  const generatePassword = () => {
    const length = 12;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_ []{}<>~`+=,.;:/?|";
    let result = '';
    for (let i = 0, n = charset.length; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * n));
    }
    setPassword(result);
  };

  return (
    <div>
      <button onClick={generatePassword}>Generate Password</button>
      <br />
      <input type="text" value={password} />
    </div>
  );
};

export default WordpressPasswordGenerator;
