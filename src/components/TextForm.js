import React, { useState } from 'react'

export default function TextForm(props) {

     function handleUpClick(){
        setText(text.toUpperCase())
        props.showAlert("Converted to UpperCase!", "success");
    }

    function handleLwClick(){
        setText(text.toLowerCase())
        props.showAlert("Converted to LowerCase!", "success");
    } 

    function handleCpClick(){
        navigator.clipboard.writeText(text);
        props.showAlert("Copy text to clipboard!", "success");
    }

    function handleRemove(){
        var newText = text.split(/[ ]+/);
        setText(newText.join(' '));
        props.showAlert("Remove text!", "warning");
    }

    function handleClear(){
        const newText = ''
        setText(newText)
        props.showAlert("Clear Text", "danger");
    }

    function handleOnChange(e){
        setText(e.target.value)
    }

    const [text, setText] = useState('');
    // text = "dhara"; //wrong way to change the text
    // setText("dhara"); //correct way to change the text

  return (
    <>
        <div className='container'>
            <h2 className='text-center mb-4'>{props.heading}</h2>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="8"></textarea>
            </div>
            <button disabled={text.length===0} className={`btn btn-${props.buttonColor} mx-1`} onClick={handleUpClick}>Uppercase</button>
            <button disabled={text.length===0} className={`btn btn-${props.buttonColor} mx-1`} onClick={handleLwClick}>Lowercase</button>
            <button disabled={text.length===0} className={`btn btn-${props.buttonColor} mx-1`} onClick={handleCpClick}>Copy Text</button>
            <button disabled={text.length===0} className={`btn btn-${props.buttonColor} mx-1`} onClick={handleRemove}>Remove extra spaces</button>
            <button disabled={text.length===0} className={`btn btn-${props.buttonColor} mx-1`} onClick={handleClear}>Clear Text</button>
        </div>
        <div className="container my-3">
            <h3>History</h3>
            <p>{text.split(/\s+/).filter((e)=>{return e.length!==0}).length} words and {text.length} characters</p>
            <p>{(0.008 * text.trim().split(/\s+/).filter((e)=>{return e.length!==0}).length)} Minutes to read</p>
            <h3>Preview</h3>
            <div className="container">
                <p>{text.length>0?text:"Nothing to preview!"}</p>
            </div>
        </div>
    </>
  )
}
