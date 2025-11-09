import { useState } from 'react';

function HelloWorld() {
  return <h1>Hello World!</h1>;
}

function ClickCounter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <p>Count: {count}</p>
    </div>
  );
}

function ItemList() {
  const items = ['Apple', 'Banana', 'Orange'];

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function UserForm() {
  const [name, setName] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        value={name} 
        onChange={handleChange} 
        placeholder="Enter your name"
      />
      <p>{name}</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>React Component</h2>
      <HelloWorld />
      
      <hr style={{ margin: '20px 0' }} />
      
      <h2>Button Click Counter</h2>
      <ClickCounter />
      
      <hr style={{ margin: '20px 0' }} />
      
      <h2>Items List</h2>
      <ItemList />
      
      <hr style={{ margin: '20px 0' }} />
      
      <h2>User Form</h2>
      <UserForm />
    </div>
  );
}