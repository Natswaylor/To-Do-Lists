import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const Tasks: React.FC = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filterCompleted, setFilterCompleted] = useState<boolean | null>(null);

  const addTask = () => {
    if (newTask.trim() === '') return;
    const task: Task = {
      id: Date.now(),
      title: newTask,
      completed: false,
    };
    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleComplete = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = filterCompleted === null 
    ? tasks 
    : tasks.filter(task => task.completed === filterCompleted);

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'flex-start', 
      alignItems: 'center', 
      minHeight: '100vh', 
      width: '100%', 
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1f1f1f 100%)',
      padding: '30px 20px',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Floating background shapes */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'linear-gradient(135deg, #7fff00, #6fdd00)',
          borderRadius: '50%',
          opacity: 0.08,
          filter: 'blur(40px)',
          top: '-100px',
          left: '-100px',
          animation: 'float 20s infinite ease-in-out'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'linear-gradient(135deg, #7fff00, #5fbf00)',
          borderRadius: '50%',
          opacity: 0.08,
          filter: 'blur(40px)',
          bottom: '-150px',
          right: '-150px',
          animation: 'float-reverse 25s infinite ease-in-out'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          background: '#7fff00',
          borderRadius: '50%',
          opacity: 0.06,
          filter: 'blur(40px)',
          top: '50%',
          right: '-50px',
          animation: 'float 30s infinite ease-in-out'
        }}></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(-30px) translateX(20px); }
          50% { transform: translateY(-60px) translateX(-20px); }
          75% { transform: translateY(-30px) translateX(20px); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          25% { transform: translateY(30px) translateX(-20px); }
          50% { transform: translateY(60px) translateX(20px); }
          75% { transform: translateY(30px) translateX(-20px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: '700px', position: 'relative', zIndex: 10 }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: '3rem',
            color: '#7fff00',
            margin: '0 0 0.5rem 0',
            fontWeight: 700,
            letterSpacing: '2px',
            textShadow: '0 0 30px rgba(127, 255, 0, 0.4)',
            position: 'relative'
          }}>
            LIST
          </h1>
          <div style={{
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #7fff00, transparent)',
            margin: '1rem 0 1.5rem 0'
          }}></div>
        </div>

        {/* Navigation Buttons */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => navigate('/home')} 
            style={{ 
              padding: '0.75rem 1.5rem', 
              cursor: 'pointer', 
              background: 'linear-gradient(135deg, #7fff00 0%, #6fdd00 100%)',
              color: '#1a1a1a', 
              border: 'none', 
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.95rem',
              boxShadow: '0 4px 20px rgba(127, 255, 0, 0.3)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 25px rgba(127, 255, 0, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(127, 255, 0, 0.3)';
            }}
          >
            ← Home
          </button>
          <button 
            onClick={() => navigate('/login')} 
            style={{ 
              padding: '0.75rem 1.5rem', 
              cursor: 'pointer', 
              backgroundColor: 'rgba(127, 255, 0, 0.1)', 
              color: '#7fff00', 
              border: '2px solid rgba(127, 255, 0, 0.4)',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(127, 255, 0, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.6)';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(127, 255, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(127, 255, 0, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.4)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Log-out
          </button>
        </div>

        {/* Stats Bar */}
        {totalCount > 0 && (
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginBottom: '2rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <div style={{
              background: 'rgba(30, 30, 30, 0.9)',
              border: '1px solid rgba(127, 255, 0, 0.2)',
              borderRadius: '10px',
              padding: '0.75rem 1.5rem',
              textAlign: 'center',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              <div style={{ color: '#7fff00', fontSize: '1.2rem', fontWeight: 'bold' }}>{completedCount}</div>
              <div style={{ color: '#999', fontSize: '0.85rem' }}>Completed</div>
            </div>
            <div style={{
              background: 'rgba(30, 30, 30, 0.9)',
              border: '1px solid rgba(127, 255, 0, 0.2)',
              borderRadius: '10px',
              padding: '0.75rem 1.5rem',
              textAlign: 'center',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              <div style={{ color: '#7fff00', fontSize: '1.2rem', fontWeight: 'bold' }}>{totalCount - completedCount}</div>
              <div style={{ color: '#999', fontSize: '0.85rem' }}>Remaining</div>
            </div>
            <div style={{
              background: 'rgba(30, 30, 30, 0.9)',
              border: '1px solid rgba(127, 255, 0, 0.2)',
              borderRadius: '10px',
              padding: '0.75rem 1.5rem',
              textAlign: 'center',
              animation: 'fadeIn 0.5s ease-out'
            }}>
              <div style={{ color: '#7fff00', fontSize: '1.2rem', fontWeight: 'bold' }}>{Math.round((completedCount / totalCount) * 100)}%</div>
              <div style={{ color: '#999', fontSize: '0.85rem' }}>Progress</div>
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => setFilterCompleted(null)}
            style={{
              padding: '0.5rem 1rem',
              background: filterCompleted === null ? '#7fff00' : 'rgba(127, 255, 0, 0.1)',
              color: filterCompleted === null ? '#1a1a1a' : '#7fff00',
              border: '1px solid rgba(127, 255, 0, 0.3)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'all 0.3s ease'
            }}
          >
            All
          </button>
          <button
            onClick={() => setFilterCompleted(false)}
            style={{
              padding: '0.5rem 1rem',
              background: filterCompleted === false ? '#7fff00' : 'rgba(127, 255, 0, 0.1)',
              color: filterCompleted === false ? '#1a1a1a' : '#7fff00',
              border: '1px solid rgba(127, 255, 0, 0.3)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'all 0.3s ease'
            }}
          >
            Active
          </button>
          <button
            onClick={() => setFilterCompleted(true)}
            style={{
              padding: '0.5rem 1rem',
              background: filterCompleted === true ? '#7fff00' : 'rgba(127, 255, 0, 0.1)',
              color: filterCompleted === true ? '#1a1a1a' : '#7fff00',
              border: '1px solid rgba(127, 255, 0, 0.3)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'all 0.3s ease'
            }}
          >
            Completed
          </button>
        </div>

        {/* Add Task Input */}
        <div style={{ 
          marginBottom: '2rem', 
          display: 'flex', 
          gap: '0.75rem',
          backgroundColor: 'rgba(30, 30, 30, 0.9)',
          padding: '1.2rem',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
          border: '1px solid rgba(127, 255, 0, 0.15)'
        }}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            style={{ 
              flex: 1,
              padding: '0.75rem 1rem', 
              border: '2px solid rgba(127, 255, 0, 0.2)',
              borderRadius: '10px',
              fontSize: '1rem',
              fontFamily: 'inherit',
              transition: 'all 0.3s ease',
              outline: 'none',
              backgroundColor: 'rgba(50, 50, 50, 0.8)',
              color: '#fff'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#7fff00';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(127, 255, 0, 0.15)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
          <button 
            onClick={addTask} 
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: 'linear-gradient(135deg, #7fff00 0%, #6fdd00 100%)',
              color: '#1a1a1a', 
              border: 'none', 
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(127, 255, 0, 0.3)',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 25px rgba(127, 255, 0, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(127, 255, 0, 0.3)';
            }}
          >
            + Add
          </button>
        </div>

        {/* Tasks List */}
        <div style={{
          backgroundColor: 'rgba(30, 30, 30, 0.9)',
          borderRadius: '15px',
          padding: '1.5rem',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
          minHeight: '200px',
          border: '1px solid rgba(127, 255, 0, 0.15)'
        }}>
          {filteredTasks.length === 0 ? (
            <p style={{ color: '#666', fontSize: '1rem', margin: 0, textAlign: 'center', padding: '2rem' }}>
              {tasks.length === 0 ? '✨ No tasks yet. Create one to get started!' : 'No tasks match this filter.'}
            </p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {filteredTasks.map((task, index) => (
                <li 
                  key={task.id} 
                  style={{ 
                    margin: index === 0 ? 0 : '0.75rem 0 0 0',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    padding: '1rem', 
                    backgroundColor: task.completed ? 'rgba(127, 255, 0, 0.05)' : 'rgba(50, 50, 50, 0.6)',
                    borderRadius: '10px',
                    border: task.completed ? '1px solid rgba(127, 255, 0, 0.2)' : '1px solid rgba(127, 255, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    animation: 'fadeIn 0.3s ease-out'
                  }}
                  onMouseEnter={(e) => {
                    if (!task.completed) {
                      e.currentTarget.style.backgroundColor = 'rgba(60, 60, 60, 0.8)';
                      e.currentTarget.style.borderColor = 'rgba(127, 255, 0, 0.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = task.completed ? 'rgba(127, 255, 0, 0.05)' : 'rgba(50, 50, 50, 0.6)';
                    e.currentTarget.style.borderColor = task.completed ? 'rgba(127, 255, 0, 0.2)' : 'rgba(127, 255, 0, 0.1)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: '0.75rem' }}>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                      style={{
                        width: '20px',
                        height: '20px',
                        cursor: 'pointer',
                        accentColor: '#7fff00'
                      }}
                    />
                    <span
                      style={{
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#666' : '#fff',
                        cursor: 'pointer',
                        flex: 1,
                        fontSize: '1rem',
                        fontWeight: 500,
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => toggleComplete(task.id)}
                    >
                      {task.title}
                    </span>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)} 
                    style={{ 
                      padding: '0.5rem 1rem', 
                      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(255, 107, 107, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 107, 107, 0.2)';
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;