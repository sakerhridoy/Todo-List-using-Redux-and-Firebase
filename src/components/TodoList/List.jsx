import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { getDatabase, ref, onValue, remove, update } from 'firebase/database';
import { motion, AnimatePresence } from 'framer-motion';


const List = () => {
  const db = getDatabase();
  const todoList = useSelector(state => state.todos);
  const [allTodos, setAllTodos] = useState([]);
  const [Modal, setModal] = useState(false)
  const [input, setInput] = useState('');
  const [Id, setId] = useState(null);
  

  const handleDlt = (id) => {
    remove(ref(db,`/todos/${id}`))
  };
  const handleEdit = (todo,id) => {
    setModal(true)
    setInput(todo)
    setId(id)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    update(ref(db, `/todos/${Id}`), {
      todo : input,
    })
    setModal(false);
    
}
  
  useEffect(() => {
    const starCountRef = ref(db, 'todos/');
    onValue(starCountRef, snapshot => {
      let arr = []
      snapshot.forEach(item => {
        arr.push({ id: item.key, ...item.val() });
      })
      setTimeout(() => {
        setAllTodos(arr);
      }, 1000);
    });
  },[])
 console.log(allTodos)
  return (
    <>
      <ul className="p-36 ">
        {allTodos.map(item => (
          <div className="flex justify-between">
            <li
              key={item.id}
              className="w-[80%] list-decimal list-outside text-xl font-semibold"
            >
              {item.todo}
            </li>
            <div className="btn">
              <button onClick={() => handleDlt(item.id)} className="mb-5 ms-5">
                Remove
              </button>
            </div>
            <div className="btn">
              <button
                onClick={() => handleEdit(item.todo, item.id)}
                className="mb-5 ms-5"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </ul>
      <AnimatePresence>
        {Modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 h-screen bg-black/30 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="py-12 px-9 bg-white rounded-xl shadow-md"
            >
              <form onSubmit={handleSubmit}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  type="text"
                  className="border outline-0 bg-[#c4c1c11e] border-[rgba(232,224,224,0.29)] p-2 rounded-md text-black font-semibold"
                />
                <div className="mt-5 text-white">
                  <button className="w-full">Update</button>
                </div>
              </form>
            </motion.div>
            <div className="absolute top-5 right-5">
              <button onClick={e => setModal(false)}>Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default List