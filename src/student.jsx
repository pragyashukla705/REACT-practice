import React from 'react';
//create a students dashboard with name,id,course and fees using props
function Student({name,id,course,fees}){
    return(
        <div>
            <h1>Student Dashboard</h1>
            <p>Name: {name}</p>
            <p>ID: {id}</p>
            <p>Course: {course}</p>
            <p>Fees: {fees}</p>
        </div>
    );
}
export default Student;     