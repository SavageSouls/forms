import React, { Fragment } from "react";

export default class InputField extends React.Component{
    state = {
        value: ''
    }

    setValue = function(value){
        console.log('setValue value', value)

        this.props.onValueChange(value)

        this.setState({value})
    }
    
    render(){
        return(
            <Fragment>
                <label htmlFor={this.props.name}>{this.props.name}</label>
                    <input 
                        type="email" 
                        id={this.props.name} 
                        name={this.props.name} 
                        placeholder={this.props.palceholder} 
                        required 
                        autoComplete="on" 
                        onChange={e=>this.setValue(e.target?.value)} 
                    />
            </Fragment>
        )
    }
}