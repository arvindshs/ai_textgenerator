  import React, { useState } from 'react';
  import axios from 'axios';
  import './App.css'

  function App() {
    const [message, setMessage] = useState('');
    const [reply, setReply] = useState('');

    const sendMessage = async () => {
      const res = await axios.post('http://localhost:5000/chat', { message });
      setReply(res.data.reply);
    };

    return (
      <div className='container' style={{ padding: 20 }}>
        <h2>AI Chatbot 🤖</h2>
        <textarea
          rows="4"
          cols="50"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask me anything..."
        />
        <br />
        <button onClick={sendMessage}>Send</button>
        <p><strong>Bot:</strong>{reply}</p>
      </div>
    );
  }

  export default App;
