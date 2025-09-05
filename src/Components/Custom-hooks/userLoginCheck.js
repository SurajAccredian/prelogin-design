import { useState } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const useLoginCheck = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const checkUserLogin = (token) => {
    if (token) {
      setOpen(true);
    } else {
      showLoginAlert();
    }
  };

  const showLoginAlert = () => {
    Swal.fire({
      title: 'You must be logged in to refer',
      text: 'To refer someone, please log in to the website first by clicking the login button below.',
      icon: 'warning',
      showCloseButton: true,
      showCancelButton: false,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Login',
    }).then((result) => {
      if (result.isConfirmed) {
        navigate('/login');
      }
    });
  };

  return { open, setOpen, checkUserLogin };
};

export default useLoginCheck;