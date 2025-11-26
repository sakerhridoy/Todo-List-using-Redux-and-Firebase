import './App.css'
import List from './components/TodoList/List'
import Form from './components/UserForm/Form'

function App() {

  return (
    <>
      <div className="flex justify-between">
        <Form />
        <List />
      </div>
    </>
  );
}

export default App
