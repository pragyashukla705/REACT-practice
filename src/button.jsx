//import React from 'react'

function Button({name,age}){             //props bhi pass kar sakte hai
    return(
        <div>
            {/* <button style={{ backgroundColor: 'blue', color: 'white' }}>{props.name}</button> */}
            <p className="form-label">This is a simple button component.</p>
            <p>{name}</p>
            <p>{age}</p>    
        </div>
    );
}
export default Button;