import { useState } from "react"
import { FaEdit } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";


function Todo() {

    const [activity,setActivity] = useState("");
    const [todo, setTodo] = useState([])
    ///for edit and save edit 

    const [visible, setVisible] =useState(false)
    const [index, setIndex]=useState(null)

    const addTodo = () =>{
        if(activity =="") return
        const updatedTodo = [...todo, activity];
        setTodo(updatedTodo);
        setActivity("")
    };

    // const deleteItem =(id)={

    //     const updatedTodo  =todo.filter((item,i)=>i!=id)
    //     setTodo(updatedTodo)
    // }
    const startEdit = (i)=>{
        setVisible(true)
        console.log(i)
        setIndex(i)
        setActivity(todo[i])
    }

    const saveEdit =()=>{
        if(activity =="") return alert("field cannot be empty")
            todo[index] = activity;
        setTodo(todo);
        setVisible(false);
        setIndex(null);
        setActivity("");
    }



  return (
    <div className="bg-blue-300 p-4 w-80 rounded" >
        <div className="flex justify-center gap-2">
            <input 
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            type="text" 
            className="bg-emerald-500 outline-0 rounded text-white text-center"/>

            {visible ?(<button className="text-white bg-black p-3 rounded hover:bg-red-600 active:scale-90 transition-duration-100"
            onClick={saveEdit}>
                Save
            </button>
            ):(
            <button className="text-white bg-black p-3 rounded    hover:bg-gray-600 active:scale-90 transition-duration-100"
            onClick={addTodo}>
                ADD
            </button>
            )}
        </div>
        <div className="w-full flex  flex-col items-center justify-between">
             {todo.map((todoItem , index) => {
                   return <div className=" bg-black w-64 mt-2 p-2 rounded text-white" key={index}>
                
                <div>
                    <span>{index+1}.</span> {todoItem}{""}
              
                <div className="flex justify-center items-center gap-2">
                    <FaEdit onClick={saveEdit} className=" text-green-600 cursor-pointer" size={20} />
                    <FaDeleteLeft onClick={addTodo} className=" text-red-700 cursor-progress"size={20}/>
                </div>

             </div>
               </div>
             })}
            
           

        </div>
    </div>
  )
}

export default Todo
