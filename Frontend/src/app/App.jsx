import { useState } from 'react'
import {Editor} from "@monaco-editor/react"
import { MonacoBinding} from "y-monaco"
import {useRef, useMemo, useEffect} from "react"
import * as Y from "yjs"
import {SocketIOProvider} from "y-socket.io"
import './App.css'

function App() {
const editorRef = useRef(null);
 const [username, setUsername] = useState(()=>{
  const params = new URLSearchParams(window.location.search);
  return params.get("username") || "";
 });

 const [users, setUsers] = useState([]);
  

const ydoc = useMemo(() => new Y.Doc(), []);
const ytext = useMemo(() => ydoc.getText("monaco"), [ydoc]);



useEffect(() => {

  if( username && editorRef.current){ 
   const provider = new SocketIOProvider("http://localhost:3000", "monaco", ydoc,{autoconnect:true});
  provider.awareness.setLocalStateField("user", {usename});

  provide.awareness.on("change", () => {
    const states = Array.from(provider.awareness.getStates().values());
    setUsers(states.map(state => state.user)).filter(user => user.username !== username);
  }); 

  const monacoBinding = new MonacoBinding(ytext, editorRef.current.getModel(), new Set([editorRef.current]), provider.awareness);
  }


}, [username,editorRef.current]);


const handleEditorMount = (editor) => {
  editorRef.current = editor;
  const provider = new SocketIOProvider("http://localhost:3000", "monaco", ydoc,{autoconnect:true});
  const monacoBinding = new MonacoBinding(ytext, editorRef.current.getModel(), new Set([editorRef.current]), provider.awareness);
}

function handleUsernameChange(e) {
  e.preventDefault();
  setUsername(e.target.username.value);
  window.history.pushState({}, "", `?username=${e.target.username.value}`);
}


if(!username){
  return (
    <div className='h-screen w-full flex justify-center items-center bg-gray-950'>
      <form   onSubmit={handleUsernameChange} className='flex flex-col gap-4'>
        <input type="text" placeholder='Enter your username' className='p-2 rounded-lg bg-gray-800 text-white'  name="username"  />
        <button className='bg-amber-50 p-2 rounded-lg' type='submit'>Join</button>
      </form>
    </div>
  )
}



  return (
  <main className='h-screen w-full  bg-gray-950 flex gap-4 p-4'>

    <aside className='h-full w-1/4 bg-amber-50 rounded-lg' ></aside>

    <section className='w-3/4 bg-neutral-800 rounded-lg overflow-hidden'>

    <Editor height="90vh"
      defaultLanguage="javascript"
      defaultValue="// some comment"
      theme="vs-dark" onMount={handleEditorMount}>
    
      </Editor>
    
    </section>
    


  </main>
  )
}

export default App
