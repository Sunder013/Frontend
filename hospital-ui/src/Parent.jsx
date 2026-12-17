import React,{useState} from "react";


function Parent(props) {
    return (
        <>
        <h1>Parent Component</h1>
        <i>{props.user}</i>
        </>
    );
}
export default Parent;