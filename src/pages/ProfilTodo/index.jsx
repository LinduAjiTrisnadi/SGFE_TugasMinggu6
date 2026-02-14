import React, { useEffect, useRef, useState } from 'react';
import ProfileCard from './partials/ProfileCard';
import TodoList from './partials/Todolist';

const ProfileTodo = () => {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const inputRef = useRef(null);
  
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const mode = JSON.parse(localStorage.getItem('isDarkMode'));

  useEffect(()=>{
    
    if (mode){
      document.body.classList.add("dark-mode");
    }else{
      document.body.classList.remove("dark-mode");
    }
  },[isDarkMode])

  return (
    <section className="flex gap-4.5">
      <ProfileCard isDarkMode={isDarkMode} setIsDarkMode ={setIsDarkMode} />
      <TodoList inputRef ={inputRef}/>
    </section>
  );
};

export default ProfileTodo;
