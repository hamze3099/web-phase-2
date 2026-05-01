import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MaintenanceScheduler: React.FC = () => {
  const [tasks, setTasks] = useState([
    {
      id: '1',
      vehicleId: 'CD-001',
      vehicleName: 'Toyota Corolla',
      task: 'Oil Change',
      dueDate: '2026-05-15',
      priority: 'high',
      status: 'scheduled',
      mileage: 45000,
      estimatedCost: 45,
      description: 'Regular oil change with synthetic oil and filter replacement'
    },
    {
      id: '2',
      vehicleId: 'CD-002',
      vehicleName: 'Kia Sportage',
      task: 'Tire Rotation',
      dueDate: '2026-05-20',
      priority: 'medium',
      status: 'in-progress',
      mileage: 32000,
      estimatedCost: 25,
      description: 'Rotate all 4 tires and check pressure levels'
    },
    {
      id: '3',
      vehicleId: 'CD-003',
      vehicleName: 'BMW 5 Series',
      task: 'Brake Inspection',
      dueDate: '2026-05-10',
      priority: 'urgent',
      status: 'overdue',
      mileage: 28000,
      estimatedCost: 120,
      description: 'Complete brake system inspection and pad replacement if needed'
    },
    {
      id: '4',
      vehicleId: 'CD-004',
      vehicleName: 'Mercedes Sprinter',
      task: 'Air Conditioning Service',
      dueDate: '2026-05-25',
      priority: 'medium',
      status: 'scheduled',
      mileage: 67000,
      estimatedCost: 85,
      description: 'AC system check, refrigerant recharge, and cabin filter replacement'
    },
    {
      id: '5',
      vehicleId: 'CD-005',
      vehicleName: 'Toyota RAV4',
      task: 'Battery Replacement',
      dueDate: '2026-05-18',
      priority: 'high',
      status: 'completed',
      mileage: 52000,
      estimatedCost: 95,
      description: 'Replace battery and test charging system'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [showAddTask, setShowAddTask] = useState(false);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  const addTask = (newTask: any) => {
    const task = {
      ...newTask,
      id: Date.now().toString(),
      status: 'scheduled'
    };
    setTasks([...tasks, task]);
    setShowAddTask(false);
  };

  const updateTaskStatus = (taskId: string, newStatus: any) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  return (
    <>
      {/* PAGE HEADER */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="display-5 fw-bold">Maintenance Scheduler</h1>
          <p className="lead text-secondary">Automated fleet maintenance tracking and scheduling system</p>
        </div>
      </div>

      {/* DASHBOARD STATS */}
      <section className="py-4 bg-light">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-3">
              <div className="card border-0 shadow p-3">
                <h3 className="text-danger fw-bold">1</h3>
                <p className="text-muted small mb-0">Urgent Tasks</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow p-3">
                <h3 className="text-warning fw-bold">1</h3>
                <p className="text-muted small mb-0">High Priority</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow p-3">
                <h3 className="text-info fw-bold">2</h3>
                <p className="text-muted small mb-0">Medium Priority</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow p-3">
                <h3 className="text-success fw-bold">1</h3>
                <p className="text-muted small mb-0">Completed This Month</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERS AND ACTIONS */}
      <section className="py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="btn-group" role="group">
                <button 
                  className={`btn ${filter === 'all' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setFilter('all')}
                >
                  All Tasks ({tasks.length})
                </button>
                <button 
                  className={`btn ${filter === 'scheduled' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setFilter('scheduled')}
                >
                  Scheduled ({tasks.filter(t => t.status === 'scheduled').length})
                </button>
                <button 
                  className={`btn ${filter === 'in-progress' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setFilter('in-progress')}
                >
                  In Progress ({tasks.filter(t => t.status === 'in-progress').length})
                </button>
                <button 
                  className={`btn ${filter === 'overdue' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setFilter('overdue')}
                >
                  Overdue ({tasks.filter(t => t.status === 'overdue').length})
                </button>
                <button 
                  className={`btn ${filter === 'completed' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setFilter('completed')}
                >
                  Completed ({tasks.filter(t => t.status === 'completed').length})
                </button>
              </div>
            </div>
            <div className="col-md-6 text-end">
              <button 
                className="btn btn-success btn-lg"
                onClick={() => setShowAddTask(true)}
              >
                <i className="bi bi-plus-circle me-2"></i>Schedule New Task
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TASKS LIST */}
      <section className="py-4">
        <div className="container">
          <div className="row">
            <div className="col-12">
              {filteredTasks.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-check-circle text-success fs-1"></i>
                  <h4 className="mt-3">No tasks found</h4>
                  <p className="text-muted">All maintenance tasks are up to date!</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Vehicle</th>
                        <th>Task</th>
                        <th>Due Date</th>
                        <th>Priority</th>
                        <th>Mileage</th>
                        <th>Estimated Cost</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTasks.map((task) => (
                        <tr key={task.id} className={task.status === 'overdue' ? 'table-danger' : ''}>
                          <td>
                            <div className="fw-semibold">{task.vehicleName}</div>
                            <small className="text-muted">ID: {task.vehicleId}</small>
                          </td>
                          <td>{task.task}</td>
                          <td>{task.dueDate}</td>
                          <td>
                            <span className="badge bg-warning text-white">High</span>
                          </td>
                          <td>{task.mileage.toLocaleString()} km</td>
                          <td>${task.estimatedCost}</td>
                          <td>
                            <span className="badge bg-warning text-white">In Progress</span>
                          </td>
                          <td>
                            <div className="btn-group btn-group-sm" role="group">
                              <button 
                                  className="btn btn-success btn-sm"
                                  onClick={() => updateTaskStatus(task.id, 'completed')}
                                >
                                  <i className="bi bi-check-fill"></i>
                                </button>
                              <button className="btn btn-outline-secondary btn-sm">
                                <i className="bi bi-three-dots"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ADD TASK MODAL */}
      {showAddTask && (
        <div className="modal show" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">
                  <i className="bi bi-wrench me-2"></i>Schedule New Maintenance Task
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white"
                  onClick={() => setShowAddTask(false)}
                >
                  <i className="bi bi-x"></i>
                </button>
              </div>
              <div className="modal-body">
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  addTask({
                    vehicleId: formData.get('vehicleId') as string,
                    vehicleName: formData.get('vehicleName') as string,
                    task: formData.get('task') as string,
                    dueDate: formData.get('dueDate') as string,
                    priority: formData.get('priority') as any,
                    mileage: parseInt(formData.get('mileage') as string),
                    estimatedCost: parseInt(formData.get('estimatedCost') as string),
                    description: formData.get('description') as string
                  });
                }}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Vehicle</label>
                      <select className="form-select" name="vehicleName" required>
                        <option value="">Select Vehicle</option>
                        <option value="Toyota Corolla">Toyota Corolla - CD-001</option>
                        <option value="Kia Sportage">Kia Sportage - CD-002</option>
                        <option value="BMW 5 Series">BMW 5 Series - CD-003</option>
                        <option value="Mercedes Sprinter">Mercedes Sprinter - CD-004</option>
                        <option value="Toyota RAV4">Toyota RAV4 - CD-005</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Task Type</label>
                      <input type="text" className="form-control" name="task" placeholder="e.g., Oil Change" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Due Date</label>
                      <input type="date" className="form-control" name="dueDate" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Priority</label>
                      <select className="form-select" name="priority" required>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Current Mileage</label>
                      <input type="number" className="form-control" name="mileage" placeholder="km" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Estimated Cost ($)</label>
                      <input type="number" className="form-control" name="estimatedCost" placeholder="0.00" required />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Description</label>
                      <textarea className="form-control" name="description" rows={3} placeholder="Detailed description of maintenance task..."></textarea>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAddTask(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-success">
                      <i className="bi bi-check-circle me-2"></i>Schedule Task
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AUTOMATION FEATURES */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h3 className="fw-bold text-center mb-4">
                <i className="bi bi-gear-fill text-success me-2"></i>
                Smart Automation Features
              </h3>
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card border-0 shadow h-100">
                    <div className="card-body text-center">
                      <i className="bi bi-calendar-check text-success fs-1 mb-3"></i>
                      <h5 className="fw-bold">Automatic Reminders</h5>
                      <p className="text-muted small">
                        Sends email/SMS notifications 7 days before scheduled maintenance
                      </p>
                      <div className="alert alert-info">
                        <strong>Next:</strong> Oil Change - CD-001 (May 15, 2026)
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card border-0 shadow h-100">
                    <div className="card-body text-center">
                      <i className="bi bi-speedometer2 text-success fs-1 mb-3"></i>
                      <h5 className="fw-bold">Mileage-Based Alerts</h5>
                      <p className="text-muted small">
                        Automatically suggests maintenance based on manufacturer recommendations
                      </p>
                      <div className="alert alert-warning">
                        <strong>Upcoming:</strong> Brake Inspection - CD-003 (May 10, 2026)
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card border-0 shadow h-100">
                    <div className="card-body text-center">
                      <i className="bi bi-graph-up text-success fs-1 mb-3"></i>
                      <h5 className="fw-bold">Cost Tracking</h5>
                      <p className="text-muted small">
                        Monitors maintenance expenses and generates monthly reports
                      </p>
                      <div className="alert alert-success">
                        <strong>May Savings:</strong> $125 with preventive maintenance
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card border-0 shadow h-100">
                    <div className="card-body text-center">
                      <i className="bi bi-shield-check text-success fs-1 mb-3"></i>
                      <h5 className="fw-bold">Compliance Tracking</h5>
                      <p className="text-muted small">
                        Ensures all vehicles meet Lebanese transportation regulations
                      </p>
                      <div className="alert alert-secondary">
                        <strong>Fleet Status:</strong> 100% Compliant
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="py-4 bg-dark text-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h4 className="fw-bold text-success mb-2">$345</h4>
              <p className="small mb-0">Total Maintenance Cost (May)</p>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold text-warning mb-2">12</h4>
              <p className="small mb-0">Tasks Scheduled</p>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold text-info mb-2">98%</h4>
              <p className="small mb-0">On-Time Completion</p>
            </div>
            <div className="col-md-3">
              <h4 className="fw-bold mb-2">24/7</h4>
              <p className="small mb-0">Automated Monitoring</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MaintenanceScheduler;
