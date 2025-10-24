import { createSlice, nanoid } from '@reduxjs/toolkit'

const taskSlice = createSlice({
    name: "tasks",
    initialState:{
        tasks:[],
        filtervalue:0
    },
    reducers:{
        addTask:{
            reducer:(state , action)=>{
                state.tasks.push(action.payload);
            },
            prepare:(text)=>{
                return{
                    payload:{
                        id: nanoid(),
                        text,
                        completed: false
                    }
                }
            }

        },
        toggleTask:(state , action)=>{
            const task = state.tasks.find(t => t.id === action.payload)
            if(task){
                task.completed= !task.completed
            }
        },
        deleteTask:(state , action)=>{
            state.tasks = state.tasks.filter(t => t.id != action.payload)
        },
        setFilter:(state , action)=>{
            state.filter = action.payload
        }

    }
});

export const  {addTask , deleteTask , toggleTask , setFilter}= taskSlice.actions;
export default taskSlice.reducer;