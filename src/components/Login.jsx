import React, {useContext, useState} from 'react'
import UserContext from '../context/UserContext';

const Login = () => {

   const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
     
    const {setUser} = useContext(UserContext)

    function handleSubmit(event){
        event.preventDefault();
        setUser({userName, password})
    }

  return (
    <div>
      <input type="text"  
      placeholder='name'
      value={userName}
      onChange={(event)=>setUserName(event.target.value)}
       /> 
      <br />
      <input type="text"
      placeholder='password'
      value={password}
      onChange={(event)=>setPassword(event.target.value)}

        />  

      <button onClick={handleSubmit}>submit</button>    
    </div>
  )
}

export default Login
