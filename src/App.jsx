import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db } from './firebase';

import Stats from './Components/Stats';
import TaskForm from './Components/TaskForm';
import FilterTabs from './Components/FilterTabs';
import TaskList from './Components/TaskList';
import Login from './Components/Login';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Tasks Listener (Real-time)
  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      // Client-side sort
      tasksData.sort((a, b) => {
        if (!a.createdAt || !b.createdAt) return 0;
        return b.createdAt.seconds - a.createdAt.seconds;
      });
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, [user]);

  // Handlers
  const addTask = async (text, priority) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "tasks"), {
        text,
        priority,
        completed: false,
        userId: user.uid,
        createdAt: serverTimestamp()
      });
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    try {
      const taskRef = doc(db, "tasks", id);
      await updateDoc(taskRef, {
        completed: !task.completed
      });
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  // derived state
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length
  };

  if (loading) return <div className="login-container">Loading...</div>;

  if (!user) return <Login />;

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon"><i className="fa-solid fa-check"></i></div>
          <span>Taskly</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            {user.email}
          </span>
          <button
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-color)',
              color: 'white',
              padding: '0.3rem 0.8rem',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Sign Out
          </button>
          <div className="theme-toggle">
            <i className="fa-regular fa-sun"></i>
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="app-header">
          <h1>Manage Your Tasks</h1>
          <p>Stay organized and boost your productivity</p>
        </header>

        <Stats tasks={tasks} />

        <TaskForm onAdd={addTask} />

        <section className="tasks-section">
          <FilterTabs
            currentFilter={filter}
            setFilter={setFilter}
            counts={counts}
          />
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </section>
      </main>
    </>
  );
}

export default App;
