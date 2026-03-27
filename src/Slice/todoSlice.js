import { createSlice, nanoid } from "@reduxjs/toolkit"


const initialState = {
    todos:[]
}

const todoSlice = createSlice({
    name:'todos',
    initialState,
    reducers:{
        addTodo:{
            reducer:(state,action)=>{
                state.todos.push(action.payload)
            },
            prepare:(text)=>({
                payload:{
                    id:nanoid(),
                    text,
                    completed:false
                }
            })
        },
        deleteTodo:(state,action)=>{
            state.todos = state.todos.filter(todo=>todo.id !== action.payload)
        },
        toggleTodo:(state,action)=>{
            const todo = state.todos.find(todo=>todo.id === action.payload)
            if(todo){
                todo.completed = !todo.completed
            }
        }
    }
})

export const { addTodo, deleteTodo, toggleTodo } = todoSlice.actions
export default todoSlice.reducer