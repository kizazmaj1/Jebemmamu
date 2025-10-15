
import React from 'react';
import { TaskStatus } from '../types';
import type { Task } from '../types';
import { AGENTS } from '../constants';

interface TaskPipelineProps {
    tasks: Task[];
    activeTask: number | null;
}

const getStatusClasses = (status: TaskStatus) => {
    switch (status) {
        case TaskStatus.COMPLETED:
            return 'bg-green-500/20 text-green-400 border-green-500/50';
        case TaskStatus.IN_PROGRESS:
            return 'bg-blue-500/20 text-blue-400 border-blue-500/50 animate-pulse';
        case TaskStatus.REVIEW:
            return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
        case TaskStatus.PENDING:
        default:
            return 'bg-gray-700/50 text-gray-400 border-gray-600';
    }
};

const TaskPipeline: React.FC<TaskPipelineProps> = ({ tasks, activeTask }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6 text-center text-white">Tok Posla</h2>
            <div className="relative flex items-center justify-between">
                {tasks.map((task, index) => {
                    const agent = AGENTS.find(a => a.id === task.agentId);
                    if (!agent) return null;
                    const Icon = agent.icon;
                    const statusClasses = getStatusClasses(task.status);
                    
                    return (
                        <React.Fragment key={task.id}>
                            <div className="flex flex-col items-center z-10">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${statusClasses} transition-all duration-500`}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <p className="mt-2 text-sm text-center font-medium w-32">{agent.role}</p>
                            </div>
                            {index < tasks.length - 1 && (
                                <div className={`flex-1 h-1 ${task.status === TaskStatus.COMPLETED || task.status === TaskStatus.IN_PROGRESS ? 'bg-indigo-500' : 'bg-gray-700'}`}></div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default TaskPipeline;
