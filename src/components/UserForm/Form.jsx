import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTodo } from '../../features/todoSlice';
import { getDatabase, push, ref, set } from "firebase/database";
import { RotatingLines } from 'react-loader-spinner';

const Form = () => {
  const db = getDatabase()
  const [todoText, setTodoText] = useState('')
  const [loader,setLoader] =useState(false)
  const dispatch = useDispatch()
  
  const handleChange = (e) => {
    setTodoText(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoader(true)
    if (todoText.trim() !== '') {
      set(push(ref(db, 'todos/')), {
        todo: todoText,
      });
      setTodoText('')
      setTimeout(() => {
        setLoader(false)
      }, 1000);
    }
  }
  return (
    <>
      <div className="p-36">
        <form onSubmit={handleSubmit} className="relative">
          <input
            className="bg-[#918f8f37]  p-2.5 rounded-md outline-0"
            value={todoText}
            onChange={handleChange}
            type="text"
            placeholder="Add todos"
          />
          {loader ? (
            <div className="absolute top-2 -right-11">
              <RotatingLines
                visible={true}
                height="30"
                width="30"
                color="grey"
                strokeWidth="5"
                animationDuration="0.75"
                ariaLabel="rotating-lines-loading"
                wrapperStyle={{}}
                wrapperClass=""
              />
            </div>
          ) : (
            <button className=" ms-3">ADD</button>
          )}
        </form>
      </div>
    </>
  );
}

export default Form