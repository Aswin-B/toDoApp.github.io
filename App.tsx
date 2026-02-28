/**
 * Minimal React Native App with Toast
 */

import React, { useState } from 'react';
import { Button, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [editTaskIndex, setEditTaskIndex] = useState<number>(-1);

  const handleAddTask = () => {
    // setTasks([...tasks, task])
   
    if(task){
      if(editTaskIndex !== -1){
        const updatedTasks = [...tasks];
        updatedTasks[editTaskIndex] = task;
        setTasks(updatedTasks);
        setEditTaskIndex(-1);
        setTask("");
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Task Updated Successfully!!',
          position: 'bottom',
          bottomOffset: 40
        })
      } 
      else{
        setTasks((prevTask) => [...prevTask, task]);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Task Added Successfully!!',
          position: 'bottom',
          bottomOffset: 40
        })
        setTask("");
      }
    }
    else{
      return;
    }
  }

  const handleEditTask = (index: any) => {
    let getEditTaskItem = tasks[index];
    setTask(getEditTaskItem);
    setEditTaskIndex(index);
  }

  const handleDeleteTask = (index:any) => {
    let updatedTasks = [...tasks];
    updatedTasks.splice(index, 1);
    setTasks(updatedTasks);
    Toast.show({
      type: 'success',
      text1: "Success",
      text2: 'Task Deleted Successfully!!',
      position: 'bottom',
      bottomOffset: 40
    })
  }

  const renderItem = ({item, index}: any) => {
    return (
      <View style={styles.taskList}>
        <Text style={styles.taskName}>{item}</Text>
        <View style={styles.taskActions}>
          <TouchableOpacity>
            <Text style={styles.editTask} onPress={() => handleEditTask(index)}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.deleteTask} onPress={() => handleDeleteTask(index)}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Text style={styles.heading}>ToDo List App using React native</Text>
        <TextInput placeholder='Enter Task' value={task} onChangeText={(task) => setTask(task)} style={styles.taskInput}/>
        <TouchableOpacity style={styles.btnArea} onPress={handleAddTask}>
          <Text style={styles.btnText}>
            {editTaskIndex !== -1 ? "Update Task" : "Add Task"}
          </Text>
        </TouchableOpacity>
        <FlatList 
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        />

      </View>
      <Toast/>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    margin: 30
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20
  },
  taskInput: {
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'black',
    marginBottom: 20
  },
  btnArea: {
    alignSelf: 'center',
    width: 200,
    backgroundColor: 'dodgerblue',
    padding: 15,
    borderRadius: 5,
    marginBottom: 20
  },
  btnText: {
    fontSize: 16,
    textAlign: 'center',
    color: 'white'
  },
  taskList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    // backgroundColor: 'gray',
    // padding: 10
  },
  taskActions: {
    flexDirection: 'row',
    gap: 10
  },
  taskName: {
    fontSize: 18
  },
  editTask: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'dodgerblue'
  },
  deleteTask: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red'
  }
});