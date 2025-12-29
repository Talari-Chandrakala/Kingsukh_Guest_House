import React,{Component} from 'react';
import '../App.css';
class  App extends Component{
    render(){
     return <h3>Hello {this.props.name},Iam from {this.props.city}</h3>

    } 
    
}
export default App;

// const Greet=(props)=>{
//     console.log(props)
//     return (
//         <div className='Greetdiv'>
//             <h1 className='heading'>hello {props.name},Iam from {props.city}</h1>
//             {props.children}
//         </div>
//     )
// }
// export default Greet;