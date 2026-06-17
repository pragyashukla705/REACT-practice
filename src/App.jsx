import Header from './header.jsx'
import Button from './button.jsx'
import Student from './student.jsx'
function App(){
  const heading=<h1>Welcome to React</h1>;
  return(
    <div>
      {heading}
      <form>
        <h1>Login Form</h1>
        <label htmlFor="username">Username:</label>
        <input type="text" id="username" name="username" /><br/><br/>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" /><br/><br/>
        <button type="submit">Login</button>
      </form>

      <div>
        <Button name="Submit" age={25}/>
       
        {/* <Button name="Submit"/>
        <Button age="Cancel"/> */}
        <Student name="Ajay" id="123" course="Computer Science" fees={50000}/>
        <Student name="Aman" id="456" course="Mathematics" fees={40000}/>
        <Student name="Amit" id="789" course="Physics" fees={45000}/>

      </div>
    </div>
  )
}
export default App
