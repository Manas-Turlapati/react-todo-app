import {useState} from 'react';
import { v4 as uuidv4 } from "uuid";
function Todo(){
    const [task,setTask]= useState("");
    const [list,setList] = useState([]);
    const [toggle,setToggle] = useState("");
    function updateTask(e){
        setTask(e.target.value);
    }
    function listItems(){
        const newArr = {
            newTask : task,
            id:uuidv4(),
            isDone:false
        }
        setList([...list,newArr]);
        setTask("");
    }
    function deleteTask(ans){
        const newArr = list.filter((i)=>{
            return i.id!==ans;
        })
        setList(newArr);
    }
    function markTask(ans){
        const updatedList = list.map((e)=>{
            if(e.id===ans){
                return {...e,isDone:!e.isDone};
            }else{
                return e;
            }
        });
        setList(updatedList);
    }
    function updateToggle(e){
        setToggle(e.target.value);
    }
    return (
      <div className="box-container">
        <div
          className="todo"
          style={{ backgroundColor: toggle || "#60A5FA", color: "white" }}
        >
          <h1 className="name">Todo List</h1>
          <label htmlFor="color">Choose Theme Color:</label>
          <label htmlFor="green">Green</label>
          <input
            type="radio"
            id="green"
            name="color"
            value="#16A34A"
            onChange={updateToggle}
          />
          <label htmlFor="blue">Blue</label>
          <input
            type="radio"
            id="blue"
            name="color"
            value="#60A5FA"
            onChange={updateToggle}
          />
          <br />
          <label htmlFor="task">Please Enter The Task: </label>
          <input
            type="text"
            placeholder="Enter Your task"
            id="task"
            value={task}
            onChange={updateTask}
          />
          <button className="add-btn" onClick={listItems}>
            Add Task
          </button>
          <ul>
            {list.map((i) => {
              return (
                <>
                  <div className="display" key={i.id}>
                    <li
                      id="new-task"
                      style={{
                        textDecoration: i.isDone ? "line-through" : "none",
                      }}
                    >
                      {i.newTask}
                    </li>
                    <button
                      className="delete-btn"
                      onClick={() => {
                        deleteTask(i.id);
                      }}
                    >
                      Delete
                    </button>
                    <button
                      className="task-done"
                      onClick={() => {
                        markTask(i.id);
                      }}
                    >
                      {i.isDone ? "Mark as Undone" : "Mark as Done"}
                    </button>
                  </div>
                </>
              );
            })}
          </ul>
        </div>
      </div>
    );
}
export default Todo;